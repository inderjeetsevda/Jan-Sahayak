import { LANGUAGES } from "@/lib/i18n";

let currentAudio = null;
let currentPlayId = 0;
const audioBlobCache = new Map();
const inflightFetches = new Map();

export function getSpeechRecognition() {
  if (typeof window === "undefined") return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

export function isSpeechSupported() {
  return Boolean(getSpeechRecognition());
}

export function stopSpeaking() {
  currentPlayId += 1;
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {
      /* ignore */
    }
    currentAudio = null;
  }
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

function cleanText(text) {
  return text.replace(/[*#_`~]/g, "").replace(/\s+/g, " ").trim();
}

function fetchTtsBlobUrl(text, lang) {
  const clean = cleanText(text);
  const key = `${lang}:${clean}`;
  if (audioBlobCache.has(key)) return Promise.resolve(audioBlobCache.get(key));
  if (inflightFetches.has(key)) return inflightFetches.get(key);

  const promise = fetch("/api/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: clean, lang }),
  })
    .then(async (res) => {
      inflightFetches.delete(key);
      if (!res.ok) return null;
      const blob = await res.blob();
      if (!blob || blob.size < 100) return null;
      const url = URL.createObjectURL(blob);
      audioBlobCache.set(key, url);
      return url;
    })
    .catch(() => {
      inflightFetches.delete(key);
      return null;
    });

  inflightFetches.set(key, promise);
  return promise;
}

export function prewarmSpeech(text, lang = "hi-IN") {
  if (typeof window === "undefined" || !text?.trim()) return;
  fetchTtsBlobUrl(text, lang);
}

function browserFallbackSpeak(text, lang, { onStart, onEnd, onError } = {}) {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    onError?.();
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(cleanText(text));
    utterance.lang = lang;
    utterance.rate = 0.96;
    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onError?.();
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onError?.();
    return false;
  }
}

export function speak(text, lang = "hi-IN", { onStart, onEnd, onError } = {}) {
  if (typeof window === "undefined" || !text?.trim()) return false;
  stopSpeaking();
  const playId = currentPlayId;
  const clean = cleanText(text);

  const playUrl = (url) => {
    if (playId !== currentPlayId) return;
    const audio = new Audio(url);
    currentAudio = audio;
    audio.onplaying = () => {
      if (playId === currentPlayId) onStart?.();
    };
    audio.onended = () => {
      if (currentAudio === audio) currentAudio = null;
      if (playId === currentPlayId) onEnd?.();
    };
    audio.onerror = () => {
      if (currentAudio === audio) currentAudio = null;
      browserFallbackSpeak(clean, lang, { onStart, onEnd, onError });
    };
    audio.play().catch(() => {
      browserFallbackSpeak(clean, lang, { onStart, onEnd, onError });
    });
  };

  // If pre-warmed or cached, plays in 0 ms! Otherwise fetches compact MP3 (~300-500 ms)
  fetchTtsBlobUrl(clean, lang).then((url) => {
    if (playId !== currentPlayId) return;
    if (url) {
      playUrl(url);
    } else {
      browserFallbackSpeak(clean, lang, { onStart, onEnd, onError });
    }
  });

  return true;
}

export function speechLangFor(code) {
  const match = LANGUAGES.find((l) => l.code === code);
  return match ? match.speech : "en-IN";
}

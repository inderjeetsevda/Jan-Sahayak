import { LANGUAGES } from "@/lib/i18n";
import { synthesizeSpeech } from "@/lib/server-fns";

let currentAudio = null;
let currentPlayId = 0;
const audioCache = new Map();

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

function browserFallbackSpeak(text, lang, { onEnd, onError } = {}) {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    onError?.();
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.94;
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onError?.();
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onError?.();
    return false;
  }
}

export function speak(text, lang = "hi-IN", { onEnd, onError } = {}) {
  if (typeof window === "undefined" || !text?.trim()) return false;
  stopSpeaking();
  const playId = currentPlayId;
  const cacheKey = `${lang}:${text.trim()}`;

  const playDataUrl = (dataUrl) => {
    if (playId !== currentPlayId) return;
    const audio = new Audio(dataUrl);
    currentAudio = audio;
    audio.onended = () => {
      if (currentAudio === audio) currentAudio = null;
      onEnd?.();
    };
    audio.onerror = () => {
      if (currentAudio === audio) currentAudio = null;
      browserFallbackSpeak(text, lang, { onEnd, onError });
    };
    audio.play().catch(() => {
      browserFallbackSpeak(text, lang, { onEnd, onError });
    });
  };

  if (audioCache.has(cacheKey)) {
    playDataUrl(audioCache.get(cacheKey));
    return true;
  }

  synthesizeSpeech({ data: { text: text.trim(), lang } })
    .then((res) => {
      if (playId !== currentPlayId) return;
      if (res?.ok && res.audioBase64) {
        const dataUrl = `data:${res.mimeType || "audio/wav"};base64,${res.audioBase64}`;
        audioCache.set(cacheKey, dataUrl);
        playDataUrl(dataUrl);
      } else {
        browserFallbackSpeak(text, lang, { onEnd, onError });
      }
    })
    .catch(() => {
      if (playId === currentPlayId) {
        browserFallbackSpeak(text, lang, { onEnd, onError });
      }
    });

  return true;
}

export function speechLangFor(code) {
  const match = LANGUAGES.find((l) => l.code === code);
  return match ? match.speech : "en-IN";
}

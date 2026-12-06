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
}

function cleanText(text) {
  return text.replace(/[*#_`~]/g, "").replace(/\s+/g, " ").trim();
}

function splitFastSentences(text) {
  const clean = cleanText(text);
  if (!clean) return [];
  const parts = clean.match(/[^।.!?]+[।.!?]+|[^।.!?]+$/g) || [clean];
  const chunks = [];
  let buf = "";
  for (const part of parts) {
    const maxLen = chunks.length === 0 ? 140 : 320;
    if ((buf + " " + part).trim().length > maxLen && buf) {
      chunks.push(buf.trim());
      buf = part;
    } else {
      buf = `${buf} ${part}`.trim();
    }
  }
  if (buf) chunks.push(buf.trim());
  return chunks;
}

function fetchTtsBlobUrl(chunk, lang) {
  const key = `${lang}:${chunk}`;
  if (audioBlobCache.has(key)) return Promise.resolve(audioBlobCache.get(key));
  if (inflightFetches.has(key)) return inflightFetches.get(key);

  const promise = fetch("/api/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: chunk, lang }),
  })
    .then(async (res) => {
      inflightFetches.delete(key);
      if (!res.ok) return null;
      const blob = await res.blob();
      if (!blob || blob.size < 200) return null;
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
  const chunks = splitFastSentences(text);
  chunks.slice(0, 2).forEach((chunk) => {
    fetchTtsBlobUrl(chunk, lang);
  });
}

export function speak(text, lang = "hi-IN", { onStart, onEnd, onError } = {}) {
  if (typeof window === "undefined" || !text?.trim()) return false;
  stopSpeaking();
  const playId = currentPlayId;
  const chunks = splitFastSentences(text);
  if (!chunks.length) return false;

  const chunkPromises = chunks.map((chunk) => fetchTtsBlobUrl(chunk, lang));

  (async () => {
    let started = false;
    for (let i = 0; i < chunkPromises.length; i += 1) {
      if (playId !== currentPlayId) return;
      const url = await chunkPromises[i];
      if (playId !== currentPlayId) return;

      if (!url) {
        if (!started) onError?.();
        else onEnd?.();
        return;
      }

      await new Promise((resolve) => {
        const audio = new Audio(url);
        currentAudio = audio;
        audio.onplaying = () => {
          if (!started) {
            started = true;
            onStart?.();
          }
        };
        audio.onended = () => {
          if (currentAudio === audio) currentAudio = null;
          resolve();
        };
        audio.onerror = () => {
          if (currentAudio === audio) currentAudio = null;
          resolve();
        };
        audio.play().catch(() => resolve());
      });
    }
    if (playId === currentPlayId) onEnd?.();
  })();

  return true;
}

export function speechLangFor(code) {
  const match = LANGUAGES.find((l) => l.code === code);
  return match ? match.speech : "en-IN";
}

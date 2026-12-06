import { LANGUAGES } from "@/lib/i18n";
import { synthesizeSpeech } from "@/lib/server-fns";

let currentAudio = null;
let currentPlayId = 0;
const audioCache = new Map();
const inflightRequests = new Map();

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

function splitIntoChunks(text) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= 220) return [clean];
  const sentences = clean.match(/[^।.!?]+[।.!?]+|[^।.!?]+$/g) || [clean];
  const chunks = [];
  let buf = "";
  for (const s of sentences) {
    if ((buf + " " + s).trim().length > 240 && buf) {
      chunks.push(buf.trim());
      buf = s;
    } else {
      buf = `${buf} ${s}`.trim();
    }
  }
  if (buf) chunks.push(buf.trim());
  return chunks;
}

async function fetchChunkAudio(chunk, lang) {
  const key = `${lang}:${chunk}`;
  if (audioCache.has(key)) return audioCache.get(key);
  if (inflightRequests.has(key)) return inflightRequests.get(key);

  const promise = synthesizeSpeech({ data: { text: chunk, lang } })
    .then((res) => {
      inflightRequests.delete(key);
      if (res?.ok && res.audioBase64) {
        const dataUrl = `data:${res.mimeType || "audio/wav"};base64,${res.audioBase64}`;
        audioCache.set(key, dataUrl);
        return dataUrl;
      }
      return null;
    })
    .catch(() => {
      inflightRequests.delete(key);
      return null;
    });

  inflightRequests.set(key, promise);
  return promise;
}

export function prewarmSpeech(text, lang = "hi-IN") {
  if (typeof window === "undefined" || !text?.trim()) return;
  const chunks = splitIntoChunks(text);
  chunks.slice(0, 3).forEach((chunk) => {
    fetchChunkAudio(chunk, lang);
  });
}

function browserFallbackSpeak(text, lang, { onStart, onEnd, onError } = {}) {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    onError?.();
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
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
  const chunks = splitIntoChunks(text);

  // Kick off all chunk fetches in parallel immediately
  const chunkPromises = chunks.map((chunk) => fetchChunkAudio(chunk, lang));

  (async () => {
    let started = false;
    for (let i = 0; i < chunkPromises.length; i += 1) {
      if (playId !== currentPlayId) return;
      const dataUrl = await chunkPromises[i];
      if (playId !== currentPlayId) return;

      if (!dataUrl) {
        if (!started) {
          browserFallbackSpeak(text, lang, { onStart, onEnd, onError });
        } else {
          onEnd?.();
        }
        return;
      }

      await new Promise((resolve) => {
        const audio = new Audio(dataUrl);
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

import { LANGUAGES } from "@/lib/i18n";
import { synthesizeSpeech } from "@/lib/server-fns";

let currentAudio = null;
let currentPlayId = 0;
const blobUrlCache = new Map();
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

function base64ToBlobUrl(base64, mimeType = "audio/wav") {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  const blob = new Blob([bytes], { type: mimeType });
  return URL.createObjectURL(blob);
}

// Split into small clauses: first chunk <= 95 chars so Gemini generates it in ~1 second!
function splitFastChunks(text) {
  const clean = text
    .replace(/[*#_`~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!clean) return [];

  const clauses = clean.match(/[^।.!?,;:\n]+[।.!?,;:\n]+|[^।.!?,;:\n]+$/g) || [clean];
  const chunks = [];
  let buf = "";

  for (const clause of clauses) {
    const limit = chunks.length === 0 ? 95 : 220;
    if ((buf + " " + clause).trim().length > limit && buf) {
      chunks.push(buf.trim());
      buf = clause;
    } else {
      buf = `${buf} ${clause}`.trim();
    }
  }
  if (buf) chunks.push(buf.trim());
  return chunks;
}

async function fetchChunkBlobUrl(chunk, lang) {
  const key = `${lang}:${chunk}`;
  if (blobUrlCache.has(key)) return blobUrlCache.get(key);
  if (inflightRequests.has(key)) return inflightRequests.get(key);

  const promise = synthesizeSpeech({ data: { text: chunk, lang } })
    .then((res) => {
      inflightRequests.delete(key);
      if (res?.ok && res.audioBase64) {
        const url = base64ToBlobUrl(res.audioBase64, res.mimeType || "audio/wav");
        blobUrlCache.set(key, url);
        return url;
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
  const chunks = splitFastChunks(text);
  // Pre-warm first 2 chunks immediately when message renders
  chunks.slice(0, 2).forEach((chunk) => {
    fetchChunkBlobUrl(chunk, lang);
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
  const chunks = splitFastChunks(text);
  if (!chunks.length) return false;

  // Launch all chunk fetches in parallel right away
  const chunkPromises = chunks.map((chunk) => fetchChunkBlobUrl(chunk, lang));

  (async () => {
    let started = false;
    for (let i = 0; i < chunkPromises.length; i += 1) {
      if (playId !== currentPlayId) return;
      const blobUrl = await chunkPromises[i];
      if (playId !== currentPlayId) return;

      if (!blobUrl) {
        if (!started) {
          browserFallbackSpeak(text, lang, { onStart, onEnd, onError });
        } else {
          onEnd?.();
        }
        return;
      }

      await new Promise((resolve) => {
        const audio = new Audio(blobUrl);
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

import { LANGUAGES } from "@/lib/i18n";

let currentPlayId = 0;
let cachedVoices = [];

function loadVoices() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  const list = window.speechSynthesis.getVoices() || [];
  if (list.length > 0) cachedVoices = list;
  return cachedVoices;
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    loadVoices();
  };
}

export function getSpeechRecognition() {
  if (typeof window === "undefined") return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

export function isSpeechSupported() {
  return Boolean(getSpeechRecognition());
}

export function stopSpeaking() {
  currentPlayId += 1;
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

function pickBestIndianVoice(lang) {
  const voices = loadVoices();
  if (!voices.length) return null;

  const target = lang.toLowerCase();
  const baseLang = target.slice(0, 2);

  // Prefer natural/neural online voices (Google / Microsoft Swara / Neerja / Lekha)
  const preferredKeywords = [
    "swara",
    "neerja",
    "google हिन्दी",
    "google hindi",
    "lekha",
    "heera",
    "ravi",
    "natural",
    "online",
    "google",
  ];

  const matchingLangVoices = voices.filter(
    (v) =>
      v.lang?.toLowerCase() === target ||
      v.lang?.toLowerCase().startsWith(`${baseLang}-`)
  );

  for (const kw of preferredKeywords) {
    const found = matchingLangVoices.find((v) =>
      v.name?.toLowerCase().includes(kw)
    );
    if (found) return found;
  }

  return matchingLangVoices[0] || null;
}

function splitCleanSentences(text) {
  const clean = text
    .replace(/[*#_`~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!clean) return [];
  return clean.match(/[^।.!?]+[।.!?]+|[^।.!?]+$/g) || [clean];
}

// Kept as a no-op export so existing imports continue working cleanly
export function prewarmSpeech() {}

export function speak(text, lang = "hi-IN", { onStart, onEnd, onError } = {}) {
  if (typeof window === "undefined" || !("speechSynthesis" in window) || !text?.trim()) {
    onError?.();
    return false;
  }

  stopSpeaking();
  const playId = currentPlayId;
  const sentences = splitCleanSentences(text);

  if (!sentences.length) {
    onError?.();
    return false;
  }

  const bestVoice = pickBestIndianVoice(lang);
  let hasStarted = false;

  // Queue sentence-by-sentence so Chrome never cuts off long applications mid-paragraph
  sentences.forEach((sentence, index) => {
    const utterance = new SpeechSynthesisUtterance(sentence.trim());
    utterance.lang = bestVoice?.lang || lang;
    if (bestVoice) utterance.voice = bestVoice;
    utterance.rate = 0.96;
    utterance.pitch = 1.0;

    if (index === 0) {
      utterance.onstart = () => {
        if (playId === currentPlayId && !hasStarted) {
          hasStarted = true;
          onStart?.();
        }
      };
    }

    if (index === sentences.length - 1) {
      utterance.onend = () => {
        if (playId === currentPlayId) onEnd?.();
      };
    }

    utterance.onerror = (e) => {
      if (e?.error === "interrupted" || e?.error === "canceled") return;
      if (playId === currentPlayId) onError?.();
    };

    window.speechSynthesis.speak(utterance);
  });

  // Trigger onStart immediately so the button switches to "Stop audio" with zero lag
  onStart?.();
  return true;
}

export function speechLangFor(code) {
  const match = LANGUAGES.find((l) => l.code === code);
  return match ? match.speech : "en-IN";
}

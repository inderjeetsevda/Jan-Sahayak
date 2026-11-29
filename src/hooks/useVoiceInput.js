import { useCallback, useEffect, useRef, useState } from "react";
import { getSpeechRecognition, isSpeechSupported } from "@/lib/voice";

/**
 * Browser speech recognition wrapper. The transcript stays in the page and is
 * never uploaded as audio — only the recognised text is used.
 */
export default function useVoiceInput({ lang = "hi-IN", onResult }) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const [error, setError] = useState("");
  const recognitionRef = useRef(null);
  const resultRef = useRef(onResult);
  const langRef = useRef(lang);

  useEffect(() => {
    resultRef.current = onResult;
  }, [onResult]);

  useEffect(() => {
    langRef.current = lang;
  }, [lang]);

  useEffect(() => {
    setSupported(isSpeechSupported());
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          /* ignore */
        }
      }
    };
  }, []);

  const stop = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        /* ignore */
      }
    }
    setListening(false);
  }, []);

  const start = useCallback(() => {
    setError("");
    const Recognition = getSpeechRecognition();
    if (!Recognition) {
      setError(
        "This browser does not support voice input. Please type your problem instead — you can also use Chrome on Android or desktop.",
      );
      return;
    }

    const recognition = new Recognition();
    recognition.lang = langRef.current;
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      let finalText = "";
      let partial = "";
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const res = event.results[i];
        if (res.isFinal) finalText += res[0].transcript;
        else partial += res[0].transcript;
      }
      setInterim(partial);
      if (finalText.trim()) {
        setInterim("");
        resultRef.current?.(finalText.trim());
      }
    };

    recognition.onerror = (event) => {
      setListening(false);
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        setError("Microphone permission was blocked. Allow microphone access in your browser, or type instead.");
      } else if (event.error === "no-speech") {
        setError("We did not hear anything. Please try again and speak a little closer to the microphone.");
      } else if (event.error === "audio-capture") {
        setError("No microphone was found on this device. You can type your problem instead.");
      } else if (event.error !== "aborted") {
        setError("Voice input stopped unexpectedly. Please try again, or type your problem.");
      }
    };

    recognition.onend = () => {
      setListening(false);
      setInterim("");
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
      setListening(true);
    } catch {
      setListening(false);
      setError("Voice input could not start. Please try again, or type your problem.");
    }
  }, []);

  const toggle = useCallback(() => {
    if (listening) stop();
    else start();
  }, [listening, start, stop]);

  return { supported, listening, interim, error, start, stop, toggle, setError };
}
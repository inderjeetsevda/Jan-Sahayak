import { env } from "cloudflare:workers";

const GEMINI_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-3.8-flash",
  "gemini-3.6-flash",
  "gemini-4-hydrogen",
];

export async function callGeminiJson(prompt) {
  const apiKey = env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  let lastError = null;

  for (const model of GEMINI_MODELS) {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [
              {
                text: "You are Jan Sahayak, an accurate and respectful civic assistance AI. Follow the user's instructions. Return only valid JSON without markdown.",
              },
            ],
          },
          contents: [
            {
              role: "user",
              parts: [{ text: prompt }],
            },
          ],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.2,
          },
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error(`Gemini API error (${model}):`, {
        status: response.status,
        message: result?.error?.message,
      });

      lastError = new Error(
        `Gemini request failed with status ${response.status}`
      );

      if ([404, 429, 500, 502, 503, 504].includes(response.status)) {
        continue;
      }

      throw lastError;
    }

    const content = result.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!content) {
      lastError = new Error(`Gemini (${model}) returned an empty response`);
      continue;
    }

    return JSON.parse(content);
  }

  throw lastError || new Error("All Gemini models failed");
}

const TTS_MODELS = [
  "gemini-2.5-flash-preview-tts",
  "gemini-2.5-pro-preview-tts",
];

function pcmBase64ToWavBase64(pcmBase64, sampleRate = 24000) {
  const binary = atob(pcmBase64);
  const pcmLen = binary.length;
  const wavBuffer = new ArrayBuffer(44 + pcmLen);
  const view = new DataView(wavBuffer);

  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + pcmLen, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true); // Byte rate
  view.setUint16(32, 2, true); // Block align
  view.setUint16(34, 16, true); // Bits per sample
  writeStr(36, "data");
  view.setUint32(40, pcmLen, true);

  const bytes = new Uint8Array(wavBuffer, 44);
  for (let i = 0; i < pcmLen; i++) bytes[i] = binary.charCodeAt(i);

  let out = "";
  const fullBytes = new Uint8Array(wavBuffer);
  const chunkSize = 0x8000;
  for (let i = 0; i < fullBytes.length; i += chunkSize) {
    out += String.fromCharCode(...fullBytes.subarray(i, i + chunkSize));
  }
  return btoa(out);
}

export async function callGeminiSpeech(text, voiceName = "Aoede") {
  const apiKey = env.GEMINI_API_KEY?.trim();
  if (!apiKey) throw new Error("GEMINI_API_KEY is not configured");

  let lastError = null;

  for (const model of TTS_MODELS) {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `Read the following civic assistance text clearly, warmly, and naturally at a steady, easy-to-understand pace in its native Indian language (Hindi, Hinglish, or Indian English):\n\n${text}`,
                },
              ],
            },
          ],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName },
              },
            },
          },
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      lastError = new Error(`Gemini TTS (${model}) failed with ${response.status}`);
      if ([404, 429, 500, 502, 503, 504].includes(response.status)) continue;
      throw lastError;
    }

    const inlineData = result.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData;
    if (!inlineData?.data) {
      lastError = new Error(`Gemini TTS (${model}) returned no audio`);
      continue;
    }

    const mime = inlineData.mimeType || "audio/L16;rate=24000";
    if (mime.includes("wav") || mime.includes("mp3") || mime.includes("ogg")) {
      return { audioBase64: inlineData.data, mimeType: mime };
    }

    const rateMatch = mime.match(/rate=(\d+)/);
    const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
    return {
      audioBase64: pcmBase64ToWavBase64(inlineData.data, sampleRate),
      mimeType: "audio/wav",
    };
  }

  throw lastError || new Error("Gemini TTS unavailable");
}

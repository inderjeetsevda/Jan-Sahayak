import { createStartHandler, defaultStreamHandler } from "@tanstack/react-start/server";

const NEURAL_VOICES = {
  "hi-IN": "hi-IN-SwaraNeural",
  "en-IN": "en-IN-NeerjaNeural",
  "mr-IN": "mr-IN-AarohiNeural",
  "bn-IN": "bn-IN-TanishaaNeural",
  "ta-IN": "ta-IN-PallaviNeural",
  "te-IN": "te-IN-ShrutiNeural",
};

const TRUSTED_CLIENT_TOKEN = "6A5AA1D4EAFF4E9FB37E23D68491D6F4";

function escapeXml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

async function generateSecMsGec() {
  const ticks = BigInt(Math.floor(Date.now() / 1000) + 11644473600) * 10000000n;
  const rounded = ticks - (ticks % 3000000000n);
  const strToHash = `${rounded}${TRUSTED_CLIENT_TOKEN}`;
  const data = new TextEncoder().encode(strToHash);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
}

async function streamEdgeNeuralTts(text, lang = "hi-IN") {
  const voice = NEURAL_VOICES[lang] || (lang.startsWith("en") ? "en-IN-NeerjaNeural" : "hi-IN-SwaraNeural");
  const voiceLang = voice.slice(0, 5);
  const secMsGec = await generateSecMsGec();
  const connId = crypto.randomUUID().replace(/-/g, "");
  const reqId = crypto.randomUUID().replace(/-/g, "");

  const wsUrl = `wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1?TrustedClientToken=${TRUSTED_CLIENT_TOKEN}&Sec-MS-GEC=${secMsGec}&Sec-MS-GEC-Version=1-130.0.2849.68&ConnectionId=${connId}`;

  const wsResp = await fetch(wsUrl.replace("wss://", "https://"), {
    headers: {
      Upgrade: "websocket",
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 Edg/130.0.0.0",
      Origin: "chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold",
    },
  });

  const ws = wsResp.webSocket;
  if (!ws) throw new Error("WebSocket upgrade failed");
  ws.accept();

  const audioChunks = [];

  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      try { ws.close(); } catch {}
      reject(new Error("Neural TTS timeout"));
    }, 8000);

    ws.addEventListener("message", (event) => {
      if (typeof event.data === "string") {
        if (event.data.includes("Path:turn.end")) {
          clearTimeout(timer);
          try { ws.close(); } catch {}
          resolve();
        }
      } else if (event.data instanceof ArrayBuffer) {
        const bytes = new Uint8Array(event.data);
        if (bytes.length > 2) {
          const headerLen = (bytes[0] << 8) | bytes[1];
          const audioStart = 2 + headerLen;
          if (audioStart < bytes.length) {
            audioChunks.push(bytes.slice(audioStart));
          }
        }
      }
    });

    ws.addEventListener("error", () => {
      clearTimeout(timer);
      reject(new Error("WebSocket TTS error"));
    });

    const timestamp = new Date().toUTCString();
    ws.send(
      `X-Timestamp:${timestamp}\r\nContent-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n{"context":{"synthesis":{"audio":{"metadataoptions":{"sentenceBoundaryEnabled":"false","wordBoundaryEnabled":"false"},"outputFormat":"audio-24khz-48kbitrate-mono-mp3"}}}}`
    );

    const ssml = `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='${voiceLang}'><voice name='${voice}'><prosody pitch='+0Hz' rate='+0%' volume='+0%'>${escapeXml(text)}</prosody></voice></speak>`;
    ws.send(
      `X-RequestId:${reqId}\r\nContent-Type:application/ssml+xml\r\nX-Timestamp:${timestamp}Z\r\nPath:ssml\r\n\r\n${ssml}`
    );
  });

  const totalLen = audioChunks.reduce((sum, c) => sum + c.length, 0);
  if (totalLen === 0) throw new Error("Empty neural audio stream");

  const merged = new Uint8Array(totalLen);
  let offset = 0;
  for (const chunk of audioChunks) {
    merged.set(chunk, offset);
    offset += chunk.length;
  }

  return new Response(merged, {
    headers: {
      "Content-Type": "audio/mpeg",
      "Cache-Control": "public, max-age=86400",
    },
  });
}

const startHandler = createStartHandler((ctx) => defaultStreamHandler(ctx));

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/api/tts") {
      try {
        let text = url.searchParams.get("text") || "";
        let lang = url.searchParams.get("lang") || "hi-IN";
        if (request.method === "POST") {
          const body = await request.json().catch(() => ({}));
          text = body.text || text;
          lang = body.lang || lang;
        }
        const clean = text.replace(/[*#_`~]/g, "").replace(/\s+/g, " ").trim().slice(0, 2500);
        if (!clean) return new Response("Missing text", { status: 400 });
        return await streamEdgeNeuralTts(clean, lang);
      } catch (err) {
        console.error("/api/tts error:", err);
        return new Response("TTS unavailable", { status: 502 });
      }
    }
    return startHandler(request, env, ctx);
  },
};

import { createStartHandler, defaultStreamHandler } from "@tanstack/react-start/server";

const SARVAM_LANG_MAP = {
  "hi-IN": "hi-IN",
  "en-IN": "en-IN",
  "mr-IN": "mr-IN",
  "bn-IN": "bn-IN",
  "ta-IN": "ta-IN",
  "te-IN": "te-IN",
};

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

        const clean = text.replace(/[*#_`~]/g, "").replace(/\s+/g, " ").trim().slice(0, 1500);
        if (!clean) return new Response("Missing text", { status: 400 });

        const sarvamKey = env.SARVAM_API_KEY?.trim();
        if (!sarvamKey) {
          return new Response(JSON.stringify({ error: "SARVAM_API_KEY not configured" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }

        const targetLang = SARVAM_LANG_MAP[lang] || (lang.startsWith("en") ? "en-IN" : "hi-IN");
        const speaker = targetLang === "en-IN" ? "priya" : "ritu";

        const sarvamRes = await fetch("https://api.sarvam.ai/text-to-speech", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "api-subscription-key": sarvamKey,
          },
          body: JSON.stringify({
            text: clean,
            target_language_code: targetLang,
            speaker,
            model: "bulbul:v3",
            speech_sample_rate: 22050,
            enable_preprocessing: true,
          }),
        });

        const data = await sarvamRes.json().catch(() => ({}));
        if (!sarvamRes.ok || !data?.audios?.[0]) {
          return new Response(
            JSON.stringify({
              error: "Sarvam TTS failed",
              status: sarvamRes.status,
              details: data,
            }),
            {
              status: 502,
              headers: { "Content-Type": "application/json" },
            }
          );
        }

        const binary = atob(data.audios[0]);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);

        return new Response(bytes, {
          headers: {
            "Content-Type": "audio/wav",
            "Cache-Control": "public, max-age=86400",
          },
        });
      } catch (err) {
        return new Response(
          JSON.stringify({ error: "TTS exception", message: err?.message || String(err) }),
          {
            status: 500,
            headers: { "Content-Type": "application/json" },
          }
        );
      }
    }
    return startHandler(request, env, ctx);
  },
};

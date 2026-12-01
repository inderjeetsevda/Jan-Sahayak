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

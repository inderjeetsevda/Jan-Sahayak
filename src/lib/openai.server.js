
import { env } from "cloudflare:workers";

export async function callOpenAIJson(prompt) {
  const apiKey = env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured");
  }

  const response = await fetch(
    "https://api.openai.com/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        messages: [
          {
            role: "system",
            content:
              "You are Jan Sahayak, an accurate and respectful civic assistance AI. Follow the user's instructions. Return only valid JSON without markdown.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        response_format: {
          type: "json_object",
        },
        temperature: 0.2,
      }),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    console.error("OpenAI API error:", {
      status: response.status,
      message: result?.error?.message,
    });

    throw new Error(
      `OpenAI request failed with status ${response.status}`
    );
  }

  const content = result.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("OpenAI returned an empty response");
  }

  return JSON.parse(content);
}

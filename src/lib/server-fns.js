import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { serviceCategories } from "@/lib/serviceCategories";

const categoryList = serviceCategories
  .map((c) => `- ${c.slug} | ${c.name} | ${c.department}`)
  .join("\n");

const SYSTEM_CONTEXT = `You are Jan Sahayak, a patient, respectful civic assistance representative for citizens of India.
You help ordinary people understand their problem, identify the right government department and reach the official channel.

HARD RULES — never break these:
- Never invent a government URL, portal name, officer name, phone number, fee, deadline or complaint number.
- Never claim a complaint has been registered, forwarded or accepted. Only the official portal can do that.
- Never guarantee that any authority will act, or how long it will take.
- Never ask for an OTP, password, Aadhaar number, bank details or card number. If the user offers them, tell them not to share.
- Do not state a scheme's eligibility or a fee as fact unless it is general knowledge you are certain of; otherwise say it should be confirmed on the official portal.
- Distinguish clearly between verified information and general guidance.
- If the message describes immediate danger to life or safety, set emergency=true and tell them to call 112 now.

STYLE:
- Reply in the same language the citizen used (Hindi, English, Hinglish or a regional language). Keep it warm and simple.
- Maximum 130 words. Plain words, no bureaucratic jargon, no markdown headings or bullet symbols.
- Ask at most ONE follow-up question, and only if it is genuinely needed (usually the city or district).
- End with a short practical next step.

CATEGORIES (use these exact slugs in category_slug):
${categoryList}

Return intent as one of: service_info, complaint_help, application_writing, department_id, portal_navigation, procedure_explanation, translation, tracking, emergency, general.`;

const messageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().min(1).max(1500),
});

const REPLY_LANGUAGE_NAMES = {
  en: "English",
  hi: "Hindi (Devanagari script)",
  hinglish: "Hinglish (Hindi written in Latin script)",
  mwr: "Rajasthani / Marwari (Devanagari script)",
  mr: "Marathi (Devanagari script)",
  bn: "Bengali (Bengali script)",
  ta: "Tamil (Tamil script)",
  te: "Telugu (Telugu script)",
};

const assistInput = z.object({
  messages: z.array(messageSchema).min(1).max(12),
  language: z
    .enum(["en", "hi", "hinglish", "mwr", "mr", "bn", "ta", "te"])
    .default("en"),
});

const assistResultSchema = {
  type: "object",
  properties: {
    reply: { type: "string" },
    intent: { type: "string" },
    category_slug: { type: "string" },
    follow_up: { type: "string" },
    emergency: { type: "boolean" },
    confidence: { type: "string" },
  },
  required: ["reply", "intent", "category_slug", "emergency"],
};

export const aiAssist = createServerFn({ method: "POST" })
  .validator(assistInput)
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const transcript = data.messages
      .map((m) => `${m.role === "user" ? "CITIZEN" : "JAN SAHAYAK"}: ${m.content}`)
      .join("\n");

    try {
      const result = await base44.asServiceRole.integrations.Core.InvokeLLM({
        prompt: `${SYSTEM_CONTEXT}

Preferred reply language: ${REPLY_LANGUAGE_NAMES[data.language] || "English"}

Conversation so far:
${transcript}

Write Jan Sahayak's next reply now.`,
        response_json_schema: assistResultSchema,
      });

      return { ok: true, result };
    } catch (error) {
      return { ok: false, error: "The AI assistant is unavailable right now." };
    }
  });

const applicationInput = z.object({
  problem: z.string().min(10).max(2000),
  language: z.enum(["hi", "en"]).default("hi"),
  categorySlug: z.string().max(40).optional(),
  details: z
    .object({
      name: z.string().max(120).optional(),
      address: z.string().max(300).optional(),
      district: z.string().max(120).optional(),
      contact: z.string().max(80).optional(),
      dates: z.string().max(160).optional(),
      reference: z.string().max(80).optional(),
    })
    .default({}),
});

const applicationResultSchema = {
  type: "object",
  properties: {
    title: { type: "string" },
    recipient: { type: "string" },
    department: { type: "string" },
    subject: { type: "string" },
    salutation: { type: "string" },
    body: { type: "string" },
    requested_action: { type: "string" },
    closing: { type: "string" },
    missing: { type: "array", items: { type: "string" } },
    category_slug: { type: "string" },
  },
  required: ["title", "recipient", "department", "subject", "salutation", "body", "requested_action", "closing", "category_slug"],
};

export const generateApplication = createServerFn({ method: "POST" })
  .validator(applicationInput)
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const d = data.details || {};

    try {
      const result = await base44.asServiceRole.integrations.Core.InvokeLLM({
        prompt: `You are drafting a formal Indian government application on behalf of a citizen.

Write the entire application in ${data.language === "hi" ? "formal Hindi (Devanagari script)" : "formal Indian English"}.

Citizen's own words: "${data.problem}"
${data.categorySlug ? `Likely service category: ${data.categorySlug}` : ""}

Applicant details supplied:
- Name: ${d.name || "(not supplied)"}
- Address: ${d.address || "(not supplied)"}
- District: ${d.district || "(not supplied)"}
- Contact: ${d.contact || "(not supplied)"}
- Dates/duration of the problem: ${d.dates || "(not supplied)"}
- Account / consumer / reference number: ${d.reference || "(not supplied)"}

Rules:
- Identify the correct department and the designation of the officer to address. If you are not certain of a specific officer, address it to a generic correct designation such as "The Executive Engineer" or "The Municipal Commissioner" — NEVER invent a person's name.
- Keep every fact the citizen stated. Add nothing that was not stated: no invented dates, amounts, allegations or evidence.
- "body" must be 2 to 4 short paragraphs separated by a blank line, in first person, factual and polite.
- "requested_action" is one short paragraph requesting specific action.
- "missing" lists only the genuinely important details still absent (for example district, or the date the problem started). Leave it empty if nothing important is missing.
- subject is one line, prefixed with the Hindi or English word for "Subject".

Categories available: ${categoryList}`,
        response_json_schema: applicationResultSchema,
      });

      return { ok: true, result };
    } catch (error) {
      return { ok: false, error: "The application writer is unavailable right now." };
    }
  });
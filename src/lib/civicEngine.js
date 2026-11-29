import { getCategory, matchCategories, serviceCategories } from "@/lib/serviceCategories";

// A rule-based civic assistant used when live AI is not reachable, and as the
// instant first response for obvious problems. It never invents links,
// reference numbers or outcomes — it only routes to the curated directory.

const EMERGENCY_WORDS = [
  "aag", "aag lag", "fire", "jal raha", "jal rahi", "blast", "dhamaka", "accident", "durghatna",
  "khatra", "danger", "emergency", "saanp", "saap", "drowning", "doob", "heart attack", "behosh",
  "murder", "khoon", "attack", "badhta paani", "flood", "baadh", "collapse", "gir gaya",
  "आग", "धमाका", "दुर्घटना", "खतरा", "बाढ़", "डूब", "बेहोश", "सांप",
];

const INTENTS = [
  { intent: "application_writing", words: ["application", "aavedan", "apply", "likhni", "likhna", "letter", "आवेदन", "पत्र"] },
  { intent: "tracking", words: ["status", "track", "reference", "complaint number", "kahan tak", "स्थिति", "ट्रैक"] },
  { intent: "translation", words: ["translate", "english mein", "hindi mein", "अनुवाद"] },
  { intent: "complaint_help", words: ["complaint", "shikayat", "complain", "report", "शिकायत", "रिपोर्ट"] },
  { intent: "procedure_explanation", words: ["kaise", "how to", "process", "procedure", "kya chahiye", "documents", "कैसे", "प्रक्रिया", "दस्तावेज"] },
];

function detectIntent(text) {
  const q = text.toLowerCase();
  const hit = INTENTS.find((entry) => entry.words.some((w) => q.includes(w)));
  return hit ? hit.intent : "general";
}

function isEmergency(text) {
  const q = text.toLowerCase();
  return EMERGENCY_WORDS.some((w) => q.includes(w));
}

const FOLLOW_UP_BY_CATEGORY = {
  water: "Aap kis sheher ya mohalle mein rehte hain? Isse sahi jal vibhag ya nagar palika batana aasaan hoga.",
  electricity: "Aapka area kis sheher mein hai, aur consumer number paas hai?",
  roads: "Yeh sadak kis sheher ya gaon mein hai? Shahri sadak aur highway ke liye alag vibhag hota hai.",
  municipal: "Aapka ward number ya mohalla ka naam kya hai?",
  ration: "Aapka ration card number paas hai? Kis mahine se rashan nahi mila?",
  identity: "Aap kaun sa dastavej banwana chahte hain — aur aap kis rajya se hain?",
  pension: "Aap kis pension ke baare mein pooch rahe hain, aur aapka district kaun sa hai?",
  education: "Kya aap scholarship ke baare mein pooch rahe hain? School ka naam aur jila bata dijiye.",
  healthcare: "Kis aspataal aur kis tareekh ki baat hai?",
  police: "Kya turant khatra hai? Agar haan, 112 par call karein. Warna bataiye kis thane ka kshetra hai.",
  land: "Aapka jila, tehsil aur khasra number kya hai?",
  other: "Apna jila aur samasya thoda vistar se bataiye.",
};

export function localAssist(text, lang = "en") {
  if (isEmergency(text)) {
    return {
      reply:
        lang === "hi"
          ? "Yeh aapaatkaleen sthiti lagti hai. Kripya turant 112 par call karein — police, fire ya ambulance ek hi number se milegi. Complaint baad mein darj kar sakte hain."
          : "This sounds like an emergency. Please call 112 immediately — police, fire and ambulance all come through that number. A civic complaint can be filed afterwards.",
      intent: "emergency",
      category_slug: "",
      follow_up: "",
      emergency: true,
      confidence: "high",
      demo: true,
    };
  }

  const matches = matchCategories(text, 1);
  const intent = detectIntent(text);
  const best = matches[0]?.category;

  if (!best) {
    return {
      reply:
        lang === "hi"
          ? "Main samajhna chahta hoon. Kripya thoda aur bataiye — kaun si samasya hai? Jaise paani, bijli, sadak, kachra, rashan, dastavej, pension, school, aspataal, police ya zameen se judi baat."
          : "I want to make sure I understand. Could you tell me a little more — is this about water, electricity, roads, garbage, ration, documents, pension, school, hospital, police or land?",
      intent: "general",
      category_slug: "",
      follow_up: "",
      emergency: false,
      confidence: "low",
      demo: true,
    };
  }

  const cat = best;
  const reply =
    lang === "hi"
      ? `Samajh gaya. Yeh ${cat.nameHi} se judi samasya hai. Iske liye zimmedari ${cat.departmentHi} ki hoti hai. Aap "${cat.name}" wale page par zaroori dastavej, poora tareeka aur official shikayat channel dekh sakte hain. ${FOLLOW_UP_BY_CATEGORY[cat.slug] || ""}`
      : `Understood. This falls under ${cat.name}. The responsible authority is usually ${cat.department}. You can open the ${cat.name} page to see the documents needed, the step-by-step procedure and the official complaint channel. ${FOLLOW_UP_BY_CATEGORY[cat.slug] || ""}`;

  return {
    reply,
    intent,
    category_slug: cat.slug,
    follow_up: FOLLOW_UP_BY_CATEGORY[cat.slug] || "",
    emergency: false,
    confidence: matches[0].score >= 5 ? "high" : "medium",
    demo: true,
  };
}

const EN_DOC = {
  to: "To",
  subject: "Subject",
  sir: "Respected Sir/Madam,",
  intro: (name, address, district) =>
    `I, ${name || "[Your name]"}, resident of ${address || "[Your full address]"}${
      district ? `, district ${district}` : ""
    }, wish to bring the following matter to your kind attention.`,
  request:
    "I therefore request you to kindly look into this matter and take the necessary action as per the applicable rules at the earliest.",
  thanks: "Thanking you.",
  yours: "Yours faithfully,",
  signature: "Signature",
  date: "Date",
};

const HI_DOC = {
  to: "सेवा में,",
  subject: "विषय",
  sir: "महोदय / महोदया,",
  intro: (name, address, district) =>
    `मैं ${name || "[आपका नाम]"}, निवासी ${address || "[आपका पूरा पता]"}${
      district ? `, जिला ${district}` : ""
    }, निम्नलिखित विषय आपके ध्यान में लाना चाहता/चाहती हूँ।`,
  request:
    "अतः आपसे विनम्र निवेदन है कि उक्त विषय की जाँच कर नियमानुसार आवश्यक कार्यवाही करने की कृपा करें।",
  thanks: "धन्यवाद।",
  yours: "भवदीय,",
  signature: "हस्ताक्षर",
  date: "दिनांक",
};

export function buildApplicationTemplate({
  problem,
  language = "hi",
  details = {},
  categorySlug,
}) {
  const lang = language === "en" ? "en" : "hi";
  const L = lang === "en" ? EN_DOC : HI_DOC;
  const cat = categorySlug ? getCategory(categorySlug) : matchCategories(problem, 1)[0]?.category;

  const department = cat
    ? lang === "en"
      ? cat.department
      : cat.departmentHi
    : lang === "en"
      ? "[Department name]"
      : "[विभाग का नाम]";

  const recipient =
    lang === "en" ? "The Competent Authority" : "सक्षम प्राधिकारी";

  const subjectLine = cat
    ? lang === "en"
      ? `Complaint regarding ${cat.name.toLowerCase()}`
      : `${cat.nameHi} संबंधी शिकायत`
    : lang === "en"
      ? "Complaint regarding a civic problem"
      : "नागरिक समस्या संबंधी शिकायत";

  const paragraphs = [
    L.intro(details.name, details.address, details.district),
    problem.trim(),
  ];

  if (details.dates) {
    paragraphs.push(
      lang === "en"
        ? `The problem has been continuing since ${details.dates}.`
        : `यह समस्या ${details.dates} से लगातार बनी हुई है।`,
    );
  }

  if (details.reference) {
    paragraphs.push(
      lang === "en"
        ? `The relevant account or reference number is ${details.reference}.`
        : `संबंधित खाता / संदर्भ संख्या ${details.reference} है।`,
    );
  }

  paragraphs.push(L.request);
  paragraphs.push(L.thanks);

  const signatureBlock = [
    L.yours,
    "",
    details.name || (lang === "en" ? "[Your name]" : "[आपका नाम]"),
    details.address || (lang === "en" ? "[Your address]" : "[आपका पता]"),
    details.contact || (lang === "en" ? "[Contact number]" : "[संपर्क नंबर]"),
    `${L.date}: ${new Date().toLocaleDateString(lang === "en" ? "en-IN" : "hi-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    })}`,
    "",
    `(${L.signature})`,
  ].join("\n");

  return {
    title: subjectLine,
    recipient,
    department,
    subject: subjectLine,
    salutation: L.sir,
    body: paragraphs.join("\n\n"),
    requested_action: L.request,
    closing: signatureBlock,
    missing: !details.district ? [lang === "en" ? "District" : "जिला"] : [],
    category_slug: cat?.slug || "",
    mode: "assisted",
  };
}

export function categoryOptions() {
  return serviceCategories.map((c) => ({ value: c.slug, label: c.name }));
}
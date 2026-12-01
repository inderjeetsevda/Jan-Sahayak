
import { getCategory, matchCategories, serviceCategories } from "@/lib/serviceCategories";

// Rule-based civic assistant used when live AI is unavailable.
// It does not invent links, reference numbers, procedures or outcomes.

const EMERGENCY_WORDS = [
  "aag", "aag lag", "fire", "jal raha", "jal rahi", "blast", "dhamaka",
  "accident", "durghatna", "khatra", "danger", "emergency", "saanp",
  "saap", "drowning", "doob", "heart attack", "behosh", "murder",
  "khoon", "attack", "badhta paani", "flood", "baadh", "collapse",
  "gir gaya", "आग", "धमाका", "दुर्घटना", "खतरा", "बाढ़", "डूब",
  "बेहोश", "सांप",
];

const INTENTS = [
  {
    intent: "application_writing",
    words: ["application", "aavedan", "apply", "likhni", "likhna", "letter", "आवेदन", "पत्र"],
  },
  {
    intent: "tracking",
    words: ["status", "track", "reference", "complaint number", "kahan tak", "स्थिति", "ट्रैक"],
  },
  {
    intent: "translation",
    words: ["translate", "english mein", "hindi mein", "अनुवाद"],
  },
  {
    intent: "complaint_help",
    words: ["complaint", "shikayat", "complain", "report", "शिकायत", "रिपोर्ट"],
  },
  {
    intent: "procedure_explanation",
    words: ["kaise", "how to", "process", "procedure", "kya chahiye", "documents", "कैसे", "प्रक्रिया", "दस्तावेज"],
  },
];

function detectIntent(text) {
  const q = text.toLowerCase();
  const hit = INTENTS.find((entry) =>
    entry.words.some((word) => q.includes(word)),
  );
  return hit ? hit.intent : "general";
}

function isEmergency(text) {
  const q = text.toLowerCase();
  return EMERGENCY_WORDS.some((word) => q.includes(word));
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
          ? "यह आपातकालीन स्थिति लगती है। कृपया तुरंत 112 पर कॉल करें — पुलिस, अग्निशमन और एम्बुलेंस के लिए यही नंबर है।"
          : "This sounds like an emergency. Please call 112 immediately — police, fire and ambulance services can be reached through this number.",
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
          ? "मैं आपकी समस्या समझना चाहता हूँ। कृपया थोड़ा और बताइए — क्या मामला पानी, बिजली, सड़क, कचरा, राशन, दस्तावेज़, पेंशन, स्कूल, अस्पताल, पुलिस या जमीन से जुड़ा है?"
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
  const followUp = FOLLOW_UP_BY_CATEGORY[cat.slug] || "";

  const reply =
    lang === "hi"
      ? `समझ गया। यह ${cat.nameHi} से जुड़ा मामला है। इसके लिए आमतौर पर ${cat.departmentHi} जिम्मेदार होता है। आप "${cat.nameHi}" वाले पेज पर जरूरी दस्तावेज़, प्रक्रिया और आधिकारिक शिकायत माध्यम देख सकते हैं। ${followUp}`
      : `Understood. This falls under ${cat.name}. The responsible authority is usually ${cat.department}. You can open the ${cat.name} page to see the required documents, procedure and official complaint channel. ${followUp}`;

  return {
    reply,
    intent,
    category_slug: cat.slug,
    follow_up: followUp,
    emergency: false,
    confidence: matches[0].score >= 5 ? "high" : "medium",
    demo: true,
  };
}

const EN_DOC = {
  subject: "Subject",
  salutation: "Respected Sir/Madam,",
  intro: (name, address, district) =>
    `I, ${name || "[Your name]"}, resident of ${address || "[Your full address]"}${district ? `, district ${district}` : ""}, respectfully submit this application for your consideration.`,
  request: "I therefore request you to kindly consider my application and take the necessary action as per the applicable rules.",
  thanks: "Thanking you.",
  yours: "Yours faithfully,",
  signature: "Signature",
  date: "Date",
};

const HI_DOC = {
  subject: "विषय",
  salutation: "महोदय / महोदया,",
  intro: (name, address, district) =>
    `मैं ${name || "[आपका नाम]"}, निवासी ${address || "[आपका पूरा पता]"}${district ? `, जिला ${district}` : ""}, सादर यह आवेदन आपके विचारार्थ प्रस्तुत करता/करती हूँ।`,
  request: "अतः आपसे निवेदन है कि मेरे आवेदन पर विचार कर नियमानुसार आवश्यक कार्यवाही करने की कृपा करें।",
  thanks: "धन्यवाद।",
  yours: "भवदीय,",
  signature: "हस्ताक्षर",
  date: "दिनांक",
};

// Detect clearly identifiable language mismatches.
// This is deliberately conservative: it does not pretend to translate text.
function needsTranslation(text, targetLanguage) {
  const value = text.trim();

  if (!value) return false;

  const hasDevanagari = /[\u0900-\u097F]/.test(value);

  if (targetLanguage === "en" && hasDevanagari) {
    return true;
  }

  if (targetLanguage === "hi" && !hasDevanagari) {
    const englishWords = (
      value.toLowerCase().match(/\b(the|this|that|please|want|need|would|application|apply|have|my|is|are|for|what|how|documents|submit)\b/g) || []
    ).length;

    return englishWords >= 2;
  }

  return false;
}

function detectApplicationPurpose(text) {
  const q = text.toLowerCase();

  const newApplicationWords = [
    "new ration card",
    "apply for ration card",
    "application for ration card",
    "naya ration card",
    "naye ration card",
    "naya card",
    "ration card banwana",
    "ration card banana",
    "बनवाना",
    "बनवाने",
    "नया राशन कार्ड",
    "नए राशन कार्ड",
    "नया कार्ड",
    "नया आवेदन",
    "नया बनाना",
  ];

  const complaintWords = [
    "not received",
    "not getting",
    "ration nahi mila",
    "ration nahi mil raha",
    "rashan nahi mila",
    "शिकायत",
    "नहीं मिला",
    "नहीं मिल रहा",
    "बंद कर दिया",
    "गलत कटौती",
  ];

  if (complaintWords.some((word) => q.includes(word))) {
    return "complaint";
  }

  if (newApplicationWords.some((word) => q.includes(word))) {
    return "new_application";
  }

  if (
    ["apply", "application", "aavedan", "आवेदन", "प्राप्त करना", "बनवाना"].some(
      (word) => q.includes(word),
    )
  ) {
    return "application";
  }

  if (["request", "निवेदन", "अनुरोध"].some((word) => q.includes(word))) {
    return "request";
  }

  return "general";
}

function getPurposeText(purpose, category, language) {
  const name = language === "en" ? category?.name : category?.nameHi;

  if (language === "en") {
    if (purpose === "new_application") {
      return `Application for a new ${name || "service"} registration`;
    }
    if (purpose === "application") {
      return `Application regarding ${name || "the requested service"}`;
    }
    if (purpose === "request") {
      return `Request regarding ${name || "the requested service"}`;
    }
    if (purpose === "complaint") {
      return `Complaint regarding ${name || "the civic issue"}`;
    }
    return `Application regarding ${name || "the requested matter"}`;
  }

  if (purpose === "new_application") {
    return `${name || "सेवा"} के लिए नया आवेदन`;
  }
  if (purpose === "application") {
    return `${name || "सेवा"} के संबंध में आवेदन`;
  }
  if (purpose === "request") {
    return `${name || "सेवा"} के संबंध में निवेदन`;
  }
  if (purpose === "complaint") {
    return `${name || "समस्या"} के संबंध में शिकायत`;
  }
  return `${name || "उक्त विषय"} के संबंध में आवेदन`;
}

export function buildApplicationTemplate({
  problem,
  language = "hi",
  details = {},
  categorySlug,
}) {
  const lang = language === "en" ? "en" : "hi";
  const L = lang === "en" ? EN_DOC : HI_DOC;
  const originalProblem = (problem || "").trim();

  const cat = categorySlug
    ? getCategory(categorySlug)
    : matchCategories(originalProblem, 1)[0]?.category;

  const department = cat
    ? lang === "en"
      ? cat.department
      : cat.departmentHi
    : lang === "en"
      ? "[Department name]"
      : "[विभाग का नाम]";

  const recipient =
    lang === "en" ? "The Competent Authority" : "सक्षम प्राधिकारी";

  const purpose = detectApplicationPurpose(originalProblem);
  const subjectLine = getPurposeText(purpose, cat, lang);

  const translationRequired = needsTranslation(originalProblem, lang);

  let descriptionParagraph;

  if (translationRequired) {
    descriptionParagraph =
      lang === "en"
        ? "[Your original request is in another language. Please use the AI generation service to translate it into English before submitting this application.]"
        : "[आपका मूल विवरण दूसरी भाषा में है। आवेदन जमा करने से पहले कृपया AI सेवा से इसका हिंदी अनुवाद करवाएँ।]";
  } else {
    descriptionParagraph = originalProblem;
  }

  const paragraphs = [
    L.intro(details.name, details.address, details.district),
    descriptionParagraph,
  ];

  if (details.dates) {
    paragraphs.push(
      lang === "en"
        ? `The matter relates to the following date or period: ${details.dates}.`
        : `यह मामला निम्नलिखित तारीख या अवधि से संबंधित है: ${details.dates}।`,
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

  const missing = [];

  if (!details.district) {
    missing.push(lang === "en" ? "District" : "जिला");
  }

  if (translationRequired) {
    missing.push(
      lang === "en"
        ? "Translate the original request into English using AI before submission"
        : "आवेदन जमा करने से पहले मूल विवरण का हिंदी अनुवाद करवाएँ",
    );
  }

  return {
    title: subjectLine,
    recipient,
    department,
    subject: subjectLine,
    salutation: L.salutation,
    body: paragraphs.join("\n\n"),
    requested_action: L.request,
    closing: signatureBlock,
    missing,
    category_slug: cat?.slug || "",
    mode: "assisted",
  };
}

export function categoryOptions() {
  return serviceCategories.map((category) => ({
    value: category.slug,
    label: category.name,
  }));
}

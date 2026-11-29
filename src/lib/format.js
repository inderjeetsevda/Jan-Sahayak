export function formatDate(value, { withTime = false } = {}) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  });
}

export function todayForDocument(lang = "en") {
  return new Date().toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export const STATUS_LABELS = {
  draft: "Draft prepared",
  ready: "Ready for submission",
  redirected: "Redirected to official portal",
  submitted_externally: "Submitted outside Jan Sahayak",
  confirmed: "Reference received",
  final: "Final",
  new: "New",
  reviewing: "Reviewing",
  resolved: "Resolved",
};
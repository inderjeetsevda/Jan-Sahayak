import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export function cleanSubject(value) {
  if (!value) return "";
  return String(value)
    .replace(/^\s*(subject|विषय)\s*[:\-–]\s*/i, "")
    .trim();
}

export function buildFullText(doc) {
  if (!doc) return "";
  return [
    doc.recipient || "",
    doc.department || "",
    "",
    `Subject: ${cleanSubject(doc.subject)}`,
    "",
    doc.salutation || "",
    "",
    doc.body || "",
    "",
    doc.closing || "",
  ]
    .filter((line, i, arr) => !(line === "" && arr[i - 1] === ""))
    .join("\n");
}

const ApplicationDocument = forwardRef(function ApplicationDocument({ doc, className }, ref) {
  if (!doc) return null;

  return (
    <article
      ref={ref}
      className={cn(
        "print-area rounded-2xl border border-border bg-white p-6 text-[#111827] shadow-[0_20px_50px_-40px_rgba(12,26,46,.6)] sm:p-9",
        className,
      )}
    >
      <div className="border-b border-[#e5e7eb] pb-4">
        <p className="text-[12px] leading-relaxed text-[#374151]">
          <span className="font-semibold">To,</span>
          <br />
          {doc.recipient || "The Competent Authority"}
          <br />
          {doc.department || ""}
        </p>
      </div>

      <p className="mt-4 text-[13px] font-semibold leading-relaxed text-[#111827]">
        Subject: <span className="font-normal">{cleanSubject(doc.subject)}</span>
      </p>

      <p className="mt-4 text-[13.5px] font-medium text-[#111827]">{doc.salutation}</p>

      <div className="mt-3 space-y-3">
        {(doc.body || "").split(/\n{2,}/).filter(Boolean).map((para, i) => (
          <p key={i} className="whitespace-pre-wrap text-[13.5px] leading-[1.85] text-[#1f2937]">
            {para}
          </p>
        ))}
      </div>

      <div className="mt-6 whitespace-pre-wrap border-t border-dashed border-[#d1d5db] pt-4 text-[13px] leading-[1.85] text-[#1f2937]">
        {doc.closing}
      </div>

      <p className="mt-6 text-[10.5px] leading-relaxed text-[#6b7280]">
        Prepared with Jan Sahayak — an independent civic assistance platform. This is a draft
        document. Please read it, correct any detail and sign before submitting to the concerned
        office. Jan Sahayak is not a government office and cannot submit or confirm this application.
      </p>
    </article>
  );
});

export default ApplicationDocument;
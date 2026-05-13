export const MEDICAL_DISCLAIMER_TEXT =
  "Vital is for informational and educational purposes only and does not provide medical advice. Speak with a qualified health professional before making changes to your training, diet, sleep or health routines.";

type MedicalDisclaimerProps = {
  variant?: "article" | "prose";
  className?: string;
};

export function MedicalDisclaimer({
  variant = "article",
  className,
}: MedicalDisclaimerProps) {
  if (variant === "prose") {
    return (
      <aside
        role="note"
        aria-label="Medical disclaimer"
        className={`callout ${className ?? ""}`.trim()}
      >
        <strong>Medical disclaimer</strong>
        {MEDICAL_DISCLAIMER_TEXT}
      </aside>
    );
  }

  return (
    <aside
      role="note"
      aria-label="Medical disclaimer"
      className={`rounded-2xl border border-ink-line bg-ink-elevated/60 px-5 py-5 md:px-6 md:py-6 ${className ?? ""}`.trim()}
    >
      <p className="text-[11px] uppercase tracking-[0.2em] text-cream-muted">
        Medical disclaimer
      </p>
      <p className="mt-2 text-sm leading-relaxed text-cream-soft md:text-[15px]">
        {MEDICAL_DISCLAIMER_TEXT}
      </p>
    </aside>
  );
}

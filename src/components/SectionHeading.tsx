interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  theme = "light",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={`${
        isCenter ? "text-center mx-auto max-w-2xl" : "text-left max-w-2xl"
      }`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 mb-3 ${
            isCenter ? "justify-center" : ""
          }`}
        >
          <span className="h-px w-6 bg-gold" aria-hidden="true" />
          <span
            className={`text-xs font-semibold uppercase tracking-[0.2em] ${
              isDark ? "text-gold" : "text-[#9E7424]"
            }`}
          >
            {eyebrow}
          </span>
          <span className="h-px w-6 bg-gold" aria-hidden="true" />
        </div>
      )}
      <h2
        className={`font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight ${
          isDark ? "text-white" : "text-navy-primary"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3.5 text-base sm:text-lg leading-relaxed ${
            isDark ? "text-slate-300" : "text-ink-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

import { Heading } from "../ui/Heading";
import { Paragraph } from "../ui/Paragraph";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-12 max-w-2xl ${centered ? "mx-auto text-center" : ""}`}
    >
      <span
        className={`mb-3 inline-block rounded-full px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] ${
          light
            ? "bg-[var(--background)]/20 text-[var(--highlight)]"
            : "bg-[var(--highlight)] text-[var(--foreground)]"
        }`}
      >
        {eyebrow}
      </span>

      <Heading
        level={2}
        className={`text-3xl sm:text-4xl lg:text-5xl ${
          light ? "text-white" : ""
        }`}
      >
        {title}
      </Heading>

      {description && (
        <Paragraph
          className={`mt-4 font-semibold ${light ? "text-white/80" : ""}`}
        >
          {description}
        </Paragraph>
      )}
    </div>
  );
}
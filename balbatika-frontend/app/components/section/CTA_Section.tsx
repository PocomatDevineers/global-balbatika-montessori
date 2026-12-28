import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Heading } from "../ui/Heading";
import { Paragraph } from "../ui/Paragraph";

export function CTASection() {
  return (
    <section className="bg-[var(--surface)] px-5 py-20">
      <div className="cartoon-border container mx-auto overflow-hidden rounded-[2.5rem] bg-[var(--primary)] px-7 py-16 text-center sm:px-12">
        <div className="animate-wiggle mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--highlight)]">
          <Sparkles className="text-[var(--foreground)]" size={30} />
        </div>

        <Heading
          level={2}
          className="mx-auto max-w-2xl text-3xl text-white sm:text-5xl"
        >
          Let's Begin a Wonderful Learning Journey Together.
        </Heading>

        <Paragraph className="mx-auto mt-5 max-w-xl font-semibold text-white/90">
          Have questions about admissions or our learning environment? We'd
          love to hear from you.
        </Paragraph>

        <Link
          href="/contact"
          className="cartoon-btn mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--highlight)] px-8 py-4 text-sm font-extrabold text-[var(--foreground)]"
        >
          Get in Touch
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
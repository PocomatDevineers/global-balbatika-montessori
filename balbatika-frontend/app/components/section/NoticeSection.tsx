import Link from "next/link";
import { ArrowRight, CalendarDays, Megaphone } from "lucide-react";
import { SectionHeading } from "../shared/SectionHeading";
import { notices } from "@/app/lib/data";
import { Card } from "../ui/Card";
import { Heading } from "../ui/Heading";

export function NoticeSection() {
  return (
    <section className="border-b-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--background)] py-20 lg:py-28">
      <div className="container mx-auto px-5">
        <SectionHeading
          eyebrow="Stay Connected"
          title="What's Happening At School?"
          description="Keep up with school announcements, admission information and important updates."
        />

        <div className="mx-auto grid max-w-4xl gap-6">
          {notices.map((notice) => (
            <Card
              key={notice.id}
              hover={false}
              className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center"
            >
              <div className="cartoon-border flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--secondary)] text-white">
                <Megaphone size={25} />
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-[var(--highlight)] px-3 py-1 text-xs font-extrabold text-[var(--foreground)]">
                    {notice.category}
                  </span>

                  <span className="flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)]">
                    <CalendarDays size={13} />
                    {notice.date}
                  </span>
                </div>

                <Heading level={3} className="mt-3 text-lg">
                  {notice.title}
                </Heading>

                <p className="mt-2 text-sm font-semibold leading-6 text-[var(--text-secondary)]">
                  {notice.description}
                </p>
              </div>

              <Link
                href="/notice"
                aria-label={`View notice board for ${notice.title}`}
                className="cartoon-btn flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--highlight)] text-[var(--foreground)] transition hover:bg-[var(--primary)] hover:text-white"
              >
                <ArrowRight size={18} />
              </Link>
            </Card>
          ))}
        </div>

        <div className="mt-9 text-center">
          <Link
            href="/notice"
            className="cartoon-btn inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-7 py-4 text-sm font-extrabold text-white"
          >
            View All Notices
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
import type { Metadata } from "next";
import { CalendarDays, Megaphone } from "lucide-react";
import { PageHero } from "../components/shared/PageHero";
import { SectionHeading } from "../components/shared/SectionHeading";
import { notices } from "../lib/data";
import { Card } from "../components/ui/Card";
import { Heading } from "../components/ui/Heading";


export const metadata: Metadata = {
  title: "Notice Board | Global Balbatika Montessori",
  description:
    "View school announcements, admission information and important updates.",
};

export default function NoticePage() {
  return (
    <>
      <PageHero
        title="Notice Board"
        description="Stay connected with school announcements and important information."
      />

      <section className="bg-[#FFF9ED] py-20 lg:py-28">
        <div className="container mx-auto px-5">
          <SectionHeading
            eyebrow="School Updates"
            title="Latest Notices & Announcements."
            description="Important updates and information for parents and guardians."
          />

          <div className="mx-auto grid max-w-4xl gap-5">
            {notices.map((notice) => (
              <Card key={notice.id} hover={false}>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                    <Megaphone size={23} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-[#27834E]">
                        {notice.category}
                      </span>

                      <span className="flex items-center gap-1 text-xs text-gray-400">
                        <CalendarDays size={13} />
                        {notice.date}
                      </span>
                    </div>

                    <Heading level={2} className="mt-4 text-xl">
                      {notice.title}
                    </Heading>

                    <p className="mt-3 text-sm leading-7 text-gray-500">
                      {notice.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
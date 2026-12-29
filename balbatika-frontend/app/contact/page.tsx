
import type { Metadata } from "next";
import {
  MapPin,
  Phone,
  Clock,
  MapPinned,
  ExternalLink,
  CalendarDays,
  Sparkles,
} from "lucide-react";

import { PageHero } from "../components/shared/PageHero";
import { Heading } from "../components/ui/Heading";
import { Paragraph } from "../components/ui/Paragraph";
import { Card } from "../components/ui/Card";
import { ContactForm } from "../components/section/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Global Balbatika Montessori",
  description:
    "Get in touch with Global Balbatika Montessori in Ranipauwa, Pokhara for admissions, school visits and inquiries.",
};

const address =
  "Ranipauwa Rd, Pokhara, Gandaki Province 33700, Nepal";

const phone = "9816615085";
const phoneLink = "+9779816615085";

const googleMapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Global+Bal+Batika+Montessori+Pokhara";

const mapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3515.6547834828266!2d83.99747889999999!3d28.217799199999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39959435a64db4bf%3A0x3b38d6ccf36036a6!2sGlobal%20Bal%20Batika%20Montessori!5e0!3m2!1sen!2snp!4v1798534722543!5m2!1sen!2snp";

const officeHours = [
  { day: "Sunday", time: "10:00 AM – 4:00 PM" },
  { day: "Monday", time: "10:00 AM – 4:00 PM" },
  { day: "Tuesday", time: "10:00 AM – 4:00 PM" },
  { day: "Wednesday", time: "10:00 AM – 4:00 PM" },
  { day: "Thursday", time: "10:00 AM – 4:00 PM" },
  { day: "Friday", time: "10:00 AM – 4:00 PM" },
  { day: "Saturday", time: "Closed" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Let's Connect"
        description="Every great learning journey begins with a conversation. We'd love to hear from you!"
      />

      {/* Contact introduction and information */}
      <section className="relative overflow-hidden bg-[#FFF9ED] py-20 lg:py-28">
        <div className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full bg-orange-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-green-200/30 blur-3xl" />

        <div className="container relative mx-auto px-5">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-[#27834E]">
              <Sparkles size={15} />
              We're here to help
            </span>

            <Heading level={2} className="mt-5 text-3xl sm:text-4xl">
              Let's Make Learning a Wonderful Journey
            </Heading>

            <Paragraph className="mx-auto mt-4 max-w-xl">
              Have questions about admissions, our learning environment or
              arranging a school visit? Reach out to us. Our team will be
              happy to help.
            </Paragraph>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-5 lg:gap-10">
            {/* Left column */}
            <div className="space-y-6 lg:col-span-2">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <Card
                  hover={false}
                  className="flex items-start gap-4 rounded-3xl border border-green-100 bg-white p-6 shadow-sm"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-[#27834E]">
                    <MapPin size={23} />
                  </div>

                  <div>
                    <h3 className="font-extrabold text-[#183D32]">
                      Visit Our School
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-gray-500">
                      {address}
                    </p>
                    <a
                      href={googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#27834E] hover:underline"
                    >
                      View location <ExternalLink size={14} />
                    </a>
                  </div>
                </Card>

                <Card
                  hover={false}
                  className="flex items-start gap-4 rounded-3xl border border-orange-100 bg-white p-6 shadow-sm"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                    <Phone size={23} />
                  </div>

                  <div>
                    <h3 className="font-extrabold text-[#183D32]">
                      Call Our Team
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                      Have a question? Give us a call.
                    </p>
                    <a
                      href={`tel:${phoneLink}`}
                      className="mt-2 inline-block text-base font-extrabold text-[#27834E] hover:underline"
                    >
                      {phone}
                    </a>
                  </div>
                </Card>
              </div>

              {/* Office hours */}
              <Card
                hover={false}
                className="rounded-3xl border border-green-100 bg-white p-6 shadow-sm sm:p-7"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-100 text-[#27834E]">
                    <Clock size={23} />
                  </div>

                  <div>
                    <h3 className="font-extrabold text-[#183D32]">
                      Office Hours
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      We're happy to welcome you.
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {officeHours.map((item) => (
                    <div
                      key={item.day}
                      className="flex items-center justify-between gap-3 border-b border-gray-100 pb-3 text-sm last:border-0 last:pb-0"
                    >
                      <span className="font-bold text-[#183D32]">
                        {item.day}
                      </span>

                      <span
                        className={
                          item.time === "Closed"
                            ? "rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-500"
                            : "font-semibold text-gray-500"
                        }
                      >
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl bg-[#F1F8F2] p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#27834E]">
                    <CalendarDays size={17} />
                    Plan your visit
                  </div>
                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    Please contact us before visiting so our team can assist
                    you.
                  </p>
                </div>

                <p className="mt-4 text-xs leading-5 text-gray-400">
                  Hours may vary on public holidays and special occasions.
                </p>
              </Card>
            </div>

            {/* Contact form */}
            <div className="rounded-[2rem] border border-green-100 bg-white p-6 shadow-[0_15px_60px_rgba(24,61,50,0.07)] sm:p-9 lg:col-span-3 lg:p-10">
              <div className="mb-8">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-orange-500">
                  Send an inquiry
                </span>

                <Heading level={2} className="mt-3 text-2xl sm:text-3xl">
                  We'd Love to Hear From You
                </Heading>

                <Paragraph className="mt-3 text-sm">
                  Fill in the details below and tell us how we can help. Our
                  team will be glad to hear from you.
                </Paragraph>
              </div>

              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map section */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container mx-auto px-5">
          <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-orange-600">
                <MapPinned size={15} />
                Find us in Pokhara
              </span>

              <Heading level={2} className="mt-5 text-3xl sm:text-4xl">
                Come and Say Hello!
              </Heading>

              <Paragraph className="mt-3">
                We'd be delighted to welcome you to Global Balbatika
                Montessori. Find us at Ranipauwa Road, Pokhara.
              </Paragraph>
            </div>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-[#27834E] px-6 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:-translate-y-1 hover:bg-[#183D32]"
            >
              <MapPinned size={18} />
              Get Directions
              <ExternalLink size={15} />
            </a>
          </div>

          <div className="overflow-hidden rounded-[2rem] border-4 border-[#F1F8F2] bg-[#F1F8F2] shadow-[0_18px_50px_rgba(24,61,50,0.10)]">
            <iframe
              src={mapEmbedUrl}
              title="Global Balbatika Montessori on Google Maps"
              width="100%"
              height="460"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              style={{ border: 0 }}
              className="block w-full"
            />
          </div>
        </div>
      </section>
    </>
  );
}

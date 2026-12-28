import type { Metadata } from "next";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";
import { siteData } from "../lib/data";
import { PageHero } from "../components/shared/PageHero";
import { Heading } from "../components/ui/Heading";
import { Paragraph } from "../components/ui/Paragraph";
import { Card } from "../components/ui/Card";
import { ContactForm } from "../components/section/ContactForm";


export const metadata: Metadata = {
  title: "Contact Us | Global Balbatika Montessori",
  description:
    "Contact Global Balbatika Montessori for school information and admission inquiries.",
};

const contactDetails = [
  {
    icon: MapPin,
    title: "Visit Our School",
    value: siteData.address,
  },
  {
    icon: Phone,
    title: "Call Us",
    value: siteData.phone,
  },
  {
    icon: Mail,
    title: "Email Us",
    value: siteData.email,
  },
  {
    icon: Clock,
    title: "Office Hours",
    value: "[Confirm official office hours]",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Let's Connect"
        description="Have a question about admissions, our school or learning opportunities? We would love to hear from you."
      />

      <section className="bg-[#FFF9ED] py-20 lg:py-28">
        <div className="container mx-auto grid gap-12 px-5 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-500">
              Get In Touch
            </span>

            <Heading level={2} className="mt-4 text-4xl">
              We'd Love to Hear From You.
            </Heading>

            <Paragraph className="mt-5">
              Whether you want to learn about admissions, arrange a school
              visit or ask a question, our team is ready to help.
            </Paragraph>

            <div className="mt-9 space-y-4">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <Card
                    key={item.title}
                    hover={false}
                    className="flex items-center gap-4 p-5"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-[#27834E]">
                      <Icon size={22} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-[#183D32]">
                        {item.title}
                      </h3>

                      <p className="mt-1 break-words text-sm text-gray-500">
                        {item.value}
                      </p>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-7 shadow-sm sm:p-10 lg:col-span-3">
            <Heading level={2} className="text-2xl">
              Send Us a Message
            </Heading>

            <Paragraph className="mt-2 text-sm">
              Complete the form below and our team can get back to you.
            </Paragraph>

            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
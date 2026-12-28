import type { Metadata } from "next";
import Image from "next/image";
import { Heart, Lightbulb, Target, Users } from "lucide-react";
import { PageHero } from "../components/shared/PageHero";
import { Heading } from "../components/ui/Heading";
import { Paragraph } from "../components/ui/Paragraph";
import { SectionHeading } from "../components/shared/SectionHeading";
import { Card } from "../components/ui/Card";

export const metadata: Metadata = {
  title: "Our Story | Global Balbatika Montessori",
  description:
    "Learn about the vision, values and learning philosophy of Global Balbatika Montessori.",
};

const values = [
  {
    icon: Heart,
    title: "Care and Kindness",
    description:
      "We believe children grow best when they feel loved, respected and supported.",
  },
  {
    icon: Lightbulb,
    title: "Curiosity",
    description:
      "We encourage children to ask questions, explore and discover new possibilities.",
  },
  {
    icon: Target,
    title: "Independence",
    description:
      "We support children in building confidence and taking ownership of their learning.",
  },
  {
    icon: Users,
    title: "Togetherness",
    description: "We value friendship, cooperation and respect for others.",
  },
];

const iconBg = [
  "bg-[var(--secondary)]",
  "bg-[var(--highlight)]",
  "bg-[var(--accent)]",
  "bg-[var(--primary)]",
];

export default function OurStoryPage() {
  return (
    <>
      <PageHero
        title="Our Story"
        description="Every child has a unique story to tell. We create a place where those stories begin with curiosity, confidence and discovery."
      />

      <section className="border-b-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--background)] py-20 lg:py-28">
        <div className="container mx-auto grid items-center gap-14 px-5 lg:grid-cols-2">
          <div className="cartoon-border relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-[var(--surface)]">
            <Image
              src="/images/school.jpg"
              alt="Global Balbatika Montessori"
              fill
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
          </div>

          <div>
            <span className="inline-block rounded-full bg-[var(--surface)] px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[var(--accent-dark)]">
              Who We Are
            </span>

            <Heading level={2} className="mt-4 text-4xl">
              Growing Through Discovery.
            </Heading>

            <Paragraph className="mt-6 font-semibold">
              We believe early childhood is a precious time for exploration,
              imagination and personal growth.
            </Paragraph>

            <Paragraph className="mt-4 font-semibold">
              At Global Balbatika Montessori, our aim is to provide an
              environment where children feel encouraged to learn, ask
              questions, develop relationships and discover their abilities.
            </Paragraph>

            <Paragraph className="mt-4 font-semibold">
              We see education as more than memorizing information. It is about
              helping children develop the confidence and skills they need for
              the journey ahead.
            </Paragraph>
          </div>
        </div>
      </section>

      <section className="border-b-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--surface)] py-20 lg:py-28">
        <div className="container mx-auto px-5">
          <SectionHeading
            eyebrow="Our Values"
            title="The Things That Guide Us."
            description="The principles that shape the way we care, teach and encourage every child."
          />

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <Card key={value.title}>
                  <div
                    className={`cartoon-border flex h-16 w-16 items-center justify-center rounded-2xl ${
                      iconBg[index % iconBg.length]
                    }`}
                  >
                    <Icon
                      size={28}
                      className={
                        index === 3 ? "text-white" : "text-[var(--foreground)]"
                      }
                    />
                  </div>

                  <Heading level={3} className="mt-6 text-xl">
                    {value.title}
                  </Heading>

                  <Paragraph className="mt-3 text-sm font-semibold">
                    {value.description}
                  </Paragraph>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[var(--background)] py-20">
        <div className="container mx-auto px-5 text-center">
          <Heading level={2} className="text-3xl sm:text-4xl">
            Every Little Step Matters.
          </Heading>

          <Paragraph className="mx-auto mt-5 max-w-2xl font-semibold">
            Our goal is to make every learning experience meaningful, enjoyable
            and full of opportunities to grow.
          </Paragraph>
        </div>
      </section>
    </>
  );
}
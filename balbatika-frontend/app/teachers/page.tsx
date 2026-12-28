import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "../components/shared/PageHero";
import { SectionHeading } from "../components/shared/SectionHeading";
import { teachers } from "../lib/data";
import { Card } from "../components/ui/Card";
import { Heading } from "../components/ui/Heading";
import { Paragraph } from "../components/ui/Paragraph";



export const metadata: Metadata = {
  title: "Our Teachers | Global Balbatika Montessori",
  description:
    "Meet the educators who encourage curiosity, creativity and confidence.",
};

export default function TeachersPage() {
  return (
    <>
      <PageHero
        title="Meet Our Teachers"
        description="Caring educators make a meaningful difference in every child's learning journey."
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="container mx-auto px-5">
          <SectionHeading
            eyebrow="Our Teaching Team"
            title="People Who Inspire Little Minds."
            description="Our educators aim to create a welcoming environment where every child feels encouraged to discover and grow."
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {teachers.map((teacher) => (
              <Card key={teacher.id} className="overflow-hidden p-0">
                <div className="relative aspect-[4/3] bg-green-50">
                  <Image
                    src={teacher.image}
                    alt={teacher.name}
                    fill
                    sizes="(max-width: 768px) 90vw, 33vw"
                    className="object-cover"
                  />
                </div>

                <div className="p-7">
                  <span className="text-xs font-bold uppercase tracking-wider text-orange-500">
                    {teacher.role}
                  </span>

                  <Heading level={3} className="mt-2 text-xl">
                    {teacher.name}
                  </Heading>

                  <Paragraph className="mt-3 text-sm">
                    {teacher.description}
                  </Paragraph>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
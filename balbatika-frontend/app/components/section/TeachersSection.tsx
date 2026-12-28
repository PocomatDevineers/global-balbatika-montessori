import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { teachers } from "@/app/lib/data";
import { SectionHeading } from "../shared/SectionHeading";
import { Card } from "../ui/Card";
import { Heading } from "../ui/Heading";

export function TeachersSection() {
  return (
    <section className="border-b-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--background)] py-20 lg:py-28">
      <div className="container mx-auto px-5">
        <SectionHeading
          eyebrow="Meet Our Educators"
          title="Guiding Little Minds With Big Hearts."
          description="Behind every wonderful learning experience is a caring educator who encourages children to discover their potential."
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {teachers.map((teacher) => (
            <Card key={teacher.id} className="overflow-hidden p-0">
              <div className="relative aspect-[4/3] bg-[var(--surface-green)]">
                <Image
                  src={teacher.image}
                  alt={teacher.name}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                  className="object-cover transition duration-500 hover:scale-105"
                />
              </div>

              <div className="p-6">
                <span className="inline-block rounded-full bg-[var(--highlight)] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[var(--foreground)]">
                  {teacher.role}
                </span>

                <Heading level={3} className="mt-3 text-xl">
                  {teacher.name}
                </Heading>

                <p className="mt-3 text-sm font-semibold leading-7 text-[var(--text-secondary)]">
                  {teacher.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/teachers"
            className="cartoon-btn inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-7 py-4 text-sm font-extrabold text-white"
          >
            Meet All Our Teachers
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
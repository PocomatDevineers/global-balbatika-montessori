import { Blocks, Palette, Compass, Heart } from "lucide-react";
import { SectionHeading } from "../shared/SectionHeading";
import { learningFeatures } from "@/app/lib/data";
import { Card } from "../ui/Card";
import { Heading } from "../ui/Heading";
import { Paragraph } from "../ui/Paragraph";

const icons = {
  blocks: Blocks,
  palette: Palette,
  compass: Compass,
  heart: Heart,
};

const iconColors = [
  "bg-[var(--secondary)]",
  "bg-[var(--highlight)]",
  "bg-[var(--accent)]",
  "bg-[var(--primary)]",
];

export function LearningApproach() {
  return (
    <section className="border-b-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--surface)] py-20 lg:py-28">
      <div className="container mx-auto px-5">
        <SectionHeading
          eyebrow="Our Learning Philosophy"
          title="Learning Is More Than Just Lessons."
          description="We make room for curiosity, creativity, friendship and discovery in every little learning journey."
        />

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {learningFeatures.map((feature, index) => {
            const Icon = icons[feature.icon as keyof typeof icons];

            return (
              <Card key={feature.number} className="p-7">
                <div
                  className={`cartoon-border flex h-16 w-16 items-center justify-center rounded-2xl ${
                    iconColors[index % iconColors.length]
                  }`}
                >
                  <Icon
                    size={28}
                    className={
                      index === 3 ? "text-white" : "text-[var(--foreground)]"
                    }
                  />
                </div>

                <span className="mt-7 block text-xs font-extrabold tracking-widest text-[var(--text-secondary)]">
                  {feature.number}
                </span>

                <Heading level={3} className="mt-2 text-xl">
                  {feature.title}
                </Heading>

                <Paragraph className="mt-3 text-sm font-semibold leading-7">
                  {feature.description}
                </Paragraph>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
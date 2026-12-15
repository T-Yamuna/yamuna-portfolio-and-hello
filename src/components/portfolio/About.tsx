import { BookOpen, Code, GraduationCap, Lightbulb } from "lucide-react";
import { about } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { Card, IconBadge, Section } from "./Section";

const icons = [GraduationCap, Code, BookOpen, Lightbulb];

export function About() {
  return (
    <Section id="about" eyebrow="About Me" title="A little about who I am" tone="butter">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal className="space-y-5 text-base leading-relaxed text-foreground sm:text-lg">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {about.highlights.map((item, index) => {
            const Icon = icons[index] ?? Lightbulb;
            return (
              <Reveal key={item.title} delay={index * 80}>
                <Card className="h-full">
                  <IconBadge>
                    <Icon className="size-5" aria-hidden="true" />
                  </IconBadge>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

import { Calendar, GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { Card, IconBadge, Section } from "./Section";

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="My academic journey">
      <ol className="relative space-y-6 border-l-2 border-border pl-6 sm:pl-10">
        {education.map((item, index) => (
          <li key={item.title} className="relative">
            <span
              className="absolute -left-[calc(1.5rem+9px)] top-8 size-4 rounded-full border-4 border-background bg-primary sm:-left-[calc(2.5rem+9px)]"
              aria-hidden="true"
            />
            <Reveal delay={index * 100}>
              <Card className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <IconBadge>
                  <GraduationCap className="size-5" aria-hidden="true" />
                </IconBadge>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-muted-foreground">{item.place}</p>
                </div>
                <p className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-accent-foreground sm:self-center">
                  <Calendar className="size-4" aria-hidden="true" />
                  {item.period}
                </p>
              </Card>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

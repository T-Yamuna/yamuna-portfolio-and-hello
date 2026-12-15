import { Briefcase, Calendar } from "lucide-react";
import { experience } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { Card, IconBadge, Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Internship Experience" title="Where I've worked" tone="butter">
      <div className="space-y-6">
        {experience.map((item) => (
          <Reveal key={item.role}>
            <Card>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <IconBadge>
                  <Briefcase className="size-5" aria-hidden="true" />
                </IconBadge>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="text-xl font-semibold text-foreground">{item.role}</h3>
                      <p className="mt-1 font-medium text-gold-deep">{item.company}</p>
                    </div>
                    <p className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-accent-foreground">
                      <Calendar className="size-4" aria-hidden="true" />
                      {item.period}
                    </p>
                  </div>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

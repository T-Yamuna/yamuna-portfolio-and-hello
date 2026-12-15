import { Award, HeartHandshake } from "lucide-react";
import { activities, certifications } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { Card, IconBadge, Section } from "./Section";

export function Certifications() {
  return (
    <Section id="certifications" eyebrow="Certifications" title="Courses and certificates">
      <div className="grid gap-5 md:grid-cols-3">
        {certifications.map((item, index) => (
          <Reveal key={item.title} delay={index * 80}>
            <Card className="h-full">
              <div className="flex items-center justify-between gap-3">
                <IconBadge>
                  <Award className="size-5" aria-hidden="true" />
                </IconBadge>
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                  {item.year}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold leading-snug text-foreground">{item.title}</h3>
              {item.issuer ? <p className="mt-1 text-sm text-muted-foreground">{item.issuer}</p> : null}
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Activities() {
  return (
    <Section
      id="activities"
      eyebrow="Volunteering and Activities"
      title="Giving back to the community"
      tone="butter"
    >
      <div className="grid gap-5 md:grid-cols-3">
        {activities.map((item, index) => (
          <Reveal key={item.title} delay={index * 80}>
            <Card className="h-full">
              <IconBadge>
                <HeartHandshake className="size-5" aria-hidden="true" />
              </IconBadge>
              <h3 className="mt-4 text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

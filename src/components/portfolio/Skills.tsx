import { Cpu, Globe, Terminal, Wrench } from "lucide-react";
import { skillGroups } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { Card, Chip, IconBadge, Section } from "./Section";

const icons = { programming: Terminal, web: Globe, technologies: Cpu, tools: Wrench } as const;

export function Skills() {
  return (
    <Section id="skills" eyebrow="Technical Skills" title="Tools and technologies I work with" tone="butter">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, index) => {
          const Icon = icons[group.key];
          return (
            <Reveal key={group.key} delay={index * 80}>
              <Card className="h-full">
                <IconBadge>
                  <Icon className="size-5" aria-hidden="true" />
                </IconBadge>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li key={skill}>
                      <Chip>{skill}</Chip>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

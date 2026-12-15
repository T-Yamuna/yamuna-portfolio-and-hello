import { ExternalLink } from "lucide-react";
import { projects } from "@/data/portfolio";
import { GitHubIcon } from "./BrandIcons";
import { LinkButton } from "./LinkButton";
import { Reveal } from "./Reveal";
import { Card, Chip, Section } from "./Section";

export function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Things I've built">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={(index % 2) * 100}>
            <Card className="flex h-full flex-col">
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-3xl font-semibold text-primary" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                  {project.tag}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-semibold leading-snug text-foreground">{project.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
                {project.tech.map((tech) => (
                  <li key={tech}>
                    <Chip>{tech}</Chip>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-5">
                <LinkButton
                  href={project.codeUrl}
                  variant="outline"
                  size="sm"
                  external
                  unavailableHint="Code link coming soon"
                >
                  <GitHubIcon className="size-4" />
                  View Code
                </LinkButton>
                <LinkButton
                  href={project.demoUrl}
                  size="sm"
                  external
                  unavailableHint="Live demo link coming soon"
                >
                  <ExternalLink className="size-4" aria-hidden="true" />
                  Live Demo
                </LinkButton>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

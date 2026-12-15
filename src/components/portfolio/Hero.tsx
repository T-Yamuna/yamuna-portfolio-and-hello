import { ArrowRight, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { LinkButton } from "./LinkButton";

function Avatar() {
  return (
    <div className="relative mx-auto size-56 sm:size-72 lg:size-80">
      <div className="absolute -inset-5 rounded-full bg-butter" aria-hidden="true" />
      <div
        className="absolute -inset-5 rounded-full border border-dashed border-primary motion-safe:animate-[spin_40s_linear_infinite]"
        aria-hidden="true"
      />
      {profile.photoUrl ? (
        <img
          src={profile.photoUrl}
          alt={`Portrait of ${profile.name}`}
          width={320}
          height={320}
          fetchPriority="high"
          decoding="async"
          className="relative size-full rounded-full border-4 border-card object-cover shadow-lift"
        />
      ) : (
        <div
          role="img"
          aria-label={`${profile.name} initials`}
          className="relative flex size-full items-center justify-center rounded-full border-4 border-card bg-linear-to-br from-secondary to-primary shadow-lift"
        >
          <span className="font-display text-7xl font-semibold tracking-tight text-primary-foreground sm:text-8xl">
            {profile.initials}
          </span>
        </div>
      )}
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="scroll-mt-20 overflow-hidden">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:py-28">
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <p className="text-lg font-medium text-gold-deep">Hello, I'm</p>
          <h1 className="mt-2 text-5xl font-semibold leading-tight text-foreground sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-lg font-semibold text-foreground sm:text-xl">{profile.role}</p>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
            {profile.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <LinkButton href="#projects">
              View My Projects
              <ArrowRight className="size-4" aria-hidden="true" />
            </LinkButton>
            <LinkButton href="#contact" variant="outline">
              <Mail className="size-4" aria-hidden="true" />
              Contact Me
            </LinkButton>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3 lg:justify-start">
            <LinkButton
              href={profile.githubUrl}
              variant="outline"
              size="icon"
              external
              label="GitHub profile"
              unavailableHint="GitHub link coming soon"
            >
              <GitHubIcon className="size-5" />
            </LinkButton>
            <LinkButton
              href={profile.linkedinUrl}
              variant="outline"
              size="icon"
              external
              label="LinkedIn profile"
              unavailableHint="LinkedIn link coming soon"
            >
              <LinkedInIcon className="size-5" />
            </LinkButton>
          </div>
        </div>

        <div className="order-1 py-5 lg:order-2">
          <Avatar />
        </div>
      </div>
    </section>
  );
}

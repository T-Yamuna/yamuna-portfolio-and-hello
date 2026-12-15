import { Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { emailHref } from "./Contact";
import { LinkButton } from "./LinkButton";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-butter">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-5 py-10 text-center sm:flex-row sm:justify-between sm:px-8 sm:text-left">
        <div>
          <p className="font-display text-xl font-semibold text-foreground">{profile.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
        </div>
        <div className="flex items-center gap-3">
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
          <LinkButton
            href={emailHref()}
            variant="outline"
            size="icon"
            label="Send an email"
            unavailableHint="Email address coming soon"
          >
            <Mail className="size-5" aria-hidden="true" />
          </LinkButton>
        </div>
      </div>
    </footer>
  );
}

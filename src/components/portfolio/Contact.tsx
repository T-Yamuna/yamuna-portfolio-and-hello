import type { ReactNode } from "react";
import { Mail, Phone } from "lucide-react";
import { profile } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "./BrandIcons";
import { ContactForm } from "./ContactForm";
import { LinkButton } from "./LinkButton";
import { Reveal } from "./Reveal";
import { IconBadge, Section } from "./Section";

const stripProtocol = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const digitsOnly = (phone: string) => phone.replace(/\D/g, "");

export const emailHref = () => (profile.email ? `mailto:${profile.email}` : "");
export const whatsappHref = () => (profile.phone ? `https://wa.me/${digitsOnly(profile.phone)}` : "");

function Detail({
  icon,
  label,
  value,
  href,
  external = false,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
      <IconBadge>{icon}</IconBadge>
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
        {href ? (
          <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="block truncate font-semibold text-foreground underline-offset-4 hover:text-gold-deep hover:underline"
          >
            {value}
          </a>
        ) : (
          <p className="text-sm text-muted-foreground">To be added</p>
        )}
      </div>
    </li>
  );
}

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's get in touch"
      intro="I'm open to opportunities and happy to connect. Reach out through any of the options below."
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <Reveal>
          <div className="h-full rounded-2xl border border-border bg-butter p-6 sm:p-8">
            <ul className="space-y-6">
              <Detail
                icon={<Mail className="size-5" aria-hidden="true" />}
                label="Email"
                value={profile.email}
                href={emailHref()}
              />
              <Detail
                icon={<Phone className="size-5" aria-hidden="true" />}
                label="Phone"
                value={profile.phone}
                href={profile.phone ? `tel:+${digitsOnly(profile.phone)}` : ""}
              />
              <Detail
                icon={<LinkedInIcon className="size-5" />}
                label="LinkedIn"
                value={stripProtocol(profile.linkedinUrl)}
                href={profile.linkedinUrl}
                external
              />
              <Detail
                icon={<GitHubIcon className="size-5" />}
                label="GitHub"
                value={stripProtocol(profile.githubUrl)}
                href={profile.githubUrl}
                external
              />
            </ul>
            <div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-6">
              <LinkButton href={whatsappHref()} external unavailableHint="WhatsApp number coming soon">
                <WhatsAppIcon className="size-4" />
                WhatsApp Chat
              </LinkButton>
              <LinkButton href={emailHref()} variant="outline" unavailableHint="Email address coming soon">
                <Mail className="size-4" aria-hidden="true" />
                Email Me
              </LinkButton>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
            <h3 className="text-xl font-semibold text-foreground">Send me a message</h3>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

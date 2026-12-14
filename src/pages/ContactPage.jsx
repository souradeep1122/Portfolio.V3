import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { SITE_META } from '../data/portfolioData';
import { Reveal } from '../components/MotionPrimitives';
import { SectionLabel, StatusBadge } from '../components/EditorialUI';

const CONTACT_CHANNELS = [
  {
    label: 'Gmail',
    value: SITE_META.email,
    description: 'Direct email for full-stack development, UI/UX design, or collaboration.',
    href: `mailto:${SITE_META.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/souradeep-saha-19571228a',
    description: 'Connect for professional updates, experience, and opportunities.',
    href: 'https://www.linkedin.com/in/souradeep-saha-19571228a/',
    icon: Linkedin,
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/souradeep1122',
    description: 'Explore repositories, MERN stack projects, and source code.',
    href: 'https://github.com/souradeep1122',
    icon: Github,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <div className="pt-28 pb-24 bg-[var(--color-bg)]">
      <div className="editorial-container">
        <SectionLabel
          number="05"
          title="Get in touch"
          heading="Let's work together"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Direct Contact Info */}
          <Reveal className="lg:col-span-5 space-y-8">
            <StatusBadge label={SITE_META.availability} dark={false} />
            <p className="text-lg text-[var(--color-muted)] leading-relaxed">
              Reach out directly via Gmail, LinkedIn, or GitHub. I&apos;m always open to discussing MERN stack development, UI/UX design, and full-stack product opportunities.
            </p>

            <div className="space-y-5 border-t border-[var(--color-border)] pt-6">
              <div>
                <div className="font-mono-meta text-[var(--color-muted)] mb-1">Phone</div>
                <a
                  href={`tel:${SITE_META.phone.replace(/\s+/g, '')}`}
                  className="font-display text-xl font-bold hover:text-[var(--color-accent)] transition-colors"
                >
                  {SITE_META.phone}
                </a>
              </div>
              <div>
                <div className="font-mono-meta text-[var(--color-muted)] mb-1">Location</div>
                <div className="font-display text-xl font-bold">{SITE_META.location}</div>
              </div>
            </div>
          </Reveal>

          {/* Highlighted Contact Channels */}
          <Reveal delay={0.1} className="lg:col-span-7 space-y-5">
            {CONTACT_CHANNELS.map((channel) => {
              const Icon = channel.icon;
              return (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noreferrer' : undefined}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-surface)]/60 p-6 sm:p-8 transition-colors duration-300 hover:border-[var(--color-ink)] hover:bg-[var(--color-surface)]"
                >
                  <div className="flex items-start gap-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-bg)] text-[var(--color-ink)] group-hover:bg-[var(--color-ink)] group-hover:text-[var(--color-bg)] transition-colors">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-mono-meta text-[var(--color-muted)] mb-1">
                        {channel.label}
                      </div>
                      <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-ink)] break-all">
                        {channel.value}
                      </div>
                      <p className="text-sm text-[var(--color-muted)] mt-2">
                        {channel.description}
                      </p>
                    </div>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-border-strong)] text-[var(--color-ink)] group-hover:bg-[var(--color-ink)] group-hover:text-[var(--color-bg)] transition-colors">
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </a>
              );
            })}
          </Reveal>
        </div>
      </div>
    </div>
  );
}

import {
  ABOUT_PRINCIPLES,
  AWARDS_LIST,
  EXPERIENCE_TIMELINE,
  SKILLS_MARQUEE,
  STATS,
} from '../data/portfolioData';
import { CountUp, Reveal } from '../components/MotionPrimitives';
import { SectionLabel, SweepButton } from '../components/EditorialUI';
import { ShowCVSection } from '../components/CVViewer';

export default function AboutPage() {
  return (
    <div className="pt-28 bg-[var(--color-bg)]">
      {/* Intro Split */}
      <section className="pb-20 md:pb-28">
        <div className="editorial-container">
          <SectionLabel number="01" title="About Souradeep Saha" heading="MERN stack craft, UI/UX precision." />

          <div className="max-w-4xl">
            <Reveal className="space-y-8">
              <p className="font-serif-editorial text-3xl md:text-5xl leading-[1.15] text-[var(--color-ink)]">
                Passionate MERN Stack Developer and UI/UX Designer with hands-on experience in full-stack web development and modern interface design.
              </p>
              <p className="text-[var(--color-muted)] leading-relaxed max-w-2xl">
                Pursuing B.Tech in Computer Science and Technology at University of Engineering and Management, Kolkata (CGPA 8.19). From designing glassmorphic mobile and desktop apps in Figma during my UI/UX internship at Kyptronix LLP to shipping production Node.js, Express, MongoDB, and AWS S3 dashboards for Pumpsense Fluid Engineering, I focus on creating intuitive, user-centric digital experiences.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-2">
                {SKILLS_MARQUEE.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-[var(--color-border-strong)] px-4 py-1.5 font-mono-meta text-[var(--color-ink)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-[var(--color-border)]">
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-display text-3xl md:text-4xl font-extrabold">
                      <CountUp target={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="font-mono-meta text-[var(--color-muted)]">{stat.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="section-py bg-[var(--color-oxblood-deep)] text-[var(--color-cream)]">
        <div className="editorial-container">
          <SectionLabel number="02" title="Philosophy" heading="Design principles" dark />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ABOUT_PRINCIPLES.map((item, idx) => (
              <Reveal key={item.num} delay={idx * 0.08}>
                <div className="border-t border-[var(--color-border-light)] pt-6">
                  <span className="font-mono-meta text-[var(--color-accent)] block mb-3">
                    {item.num}
                  </span>
                  <h3 className="font-display text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-[var(--color-cream-muted)] leading-relaxed">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Awards */}
      <section className="section-py bg-[var(--color-bg)]">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-6">
            <SectionLabel number="03" title="Experience" heading="Timeline" />
            <div className="border-b border-[var(--color-border)]">
              {EXPERIENCE_TIMELINE.map((row) => (
                <div
                  key={row.period}
                  className="border-t border-[var(--color-border)] py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <div className="font-display font-bold text-lg">{row.role}</div>
                    <div className="text-sm text-[var(--color-muted)]">{row.company}</div>
                  </div>
                  <span className="font-mono-meta text-[var(--color-muted)]">{row.period}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <SectionLabel number="04" title="Credentials" heading="Certifications" />
            <div className="border-b border-[var(--color-border)]">
              {AWARDS_LIST.map((item) => (
                <div
                  key={item.award}
                  className="border-t border-[var(--color-border)] py-5 flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="font-display font-bold text-lg">{item.award}</div>
                    <div className="text-sm text-[var(--color-muted)]">{item.project}</div>
                  </div>
                  <span className="font-mono-meta text-[var(--color-accent)]">{item.year}</span>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <SweepButton to="/contact" variant="dark">
                START A PROJECT
              </SweepButton>
            </div>
          </div>
        </div>
      </section>
      <ShowCVSection />
    </div>
  );
}

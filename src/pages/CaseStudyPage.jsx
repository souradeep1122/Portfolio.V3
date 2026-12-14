import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Reveal } from '../components/MotionPrimitives';
import { SweepButton } from '../components/EditorialUI';

export default function CaseStudyPage() {
  const { slug } = useParams();
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[currentIndex >= 0 ? currentIndex : 0];
  const nextProject = PROJECTS[(currentIndex >= 0 ? currentIndex + 1 : 1) % PROJECTS.length];

  return (
    <article className="pt-28 pb-24 bg-[var(--color-bg)]">
      <div className="editorial-container">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 font-mono-meta text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors mb-10"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Work</span>
        </Link>

        {/* Hero Title & Meta */}
        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-4 font-mono-meta text-[var(--color-muted)] mb-4">
            <span>{project.year}</span>
            <span>·</span>
            <span>{project.type}</span>
          </div>
          <h1
            className="font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-[var(--color-ink)] mb-6"
            style={{ fontSize: 'var(--text-h1)' }}
          >
            {project.title}
          </h1>
          <p className="text-xl md:text-2xl text-[var(--color-muted)] max-w-3xl leading-relaxed">
            {project.description}
          </p>
        </header>

        {/* Hero Image */}
        <Reveal className="mb-16">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-editorial)] border border-[var(--color-border)] bg-[var(--token-x5qMuoOnZ)] flex items-center justify-center">
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-contain"
            />
          </div>
        </Reveal>

        {/* Sticky Meta Sidebar + Editorial Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          <aside className="lg:col-span-4 lg:sticky lg:top-28 border-t border-[var(--color-border)] pt-6 space-y-6">
            <div>
              <div className="font-mono-meta text-[var(--color-muted)] mb-1">Client</div>
              <div className="font-display font-bold text-lg">{project.client}</div>
            </div>
            <div>
              <div className="font-mono-meta text-[var(--color-muted)] mb-1">Year</div>
              <div className="font-display font-bold text-lg">{project.year}</div>
            </div>
            <div>
              <div className="font-mono-meta text-[var(--color-muted)] mb-1">Role</div>
              <div className="font-display font-bold text-lg">{project.role}</div>
            </div>
            <div>
              <div className="font-mono-meta text-[var(--color-muted)] mb-2">Tools</div>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-[var(--color-border-strong)] px-3 py-1 font-mono-meta"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
            {project.liveUrl && (
              <div className="pt-2">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-ink)] px-5 py-2.5 font-mono-meta font-semibold text-[var(--color-bg)] hover:bg-white transition-colors"
                >
                  <span>Visit Live Project</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </aside>

          <div className="lg:col-span-8 space-y-14">
            <Reveal>
              <h2 className="font-mono-meta text-[var(--color-accent)] mb-3">01 / The Challenge</h2>
              <p className="text-lg md:text-xl leading-relaxed text-[var(--color-ink)]">
                {project.challenge}
              </p>
            </Reveal>

            <Reveal>
              <h2 className="font-mono-meta text-[var(--color-accent)] mb-3">02 / The Approach</h2>
              <p className="text-lg md:text-xl leading-relaxed text-[var(--color-ink)]">
                {project.approach}
              </p>
            </Reveal>

            {/* Motion with purpose callout */}
            <Reveal>
              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
                <div className="font-mono-meta text-[var(--color-accent)] mb-2">
                  Motion with purpose
                </div>
                <p className="font-serif-editorial text-2xl md:text-3xl leading-snug text-[var(--color-ink)]">
                  &ldquo;{project.motionPrinciple}&rdquo;
                </p>
              </div>
            </Reveal>

            {/* Secondary Image */}
            <Reveal>
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-editorial)] border border-[var(--color-border)] bg-[var(--token-x5qMuoOnZ)] flex items-center justify-center">
                <img
                  src={project.secondaryImage}
                  alt={`${project.title} detail`}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
            </Reveal>

            {/* Result + Metrics */}
            <Reveal>
              <h2 className="font-mono-meta text-[var(--color-accent)] mb-3">03 / The Result</h2>
              <p className="text-lg md:text-xl leading-relaxed text-[var(--color-ink)] mb-8">
                {project.result}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[var(--color-border)] pt-8">
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-display text-3xl md:text-4xl font-extrabold text-[var(--color-ink)]">
                      {m.value}
                    </div>
                    <div className="font-mono-meta text-[var(--color-muted)]">{m.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Next Project Navigation */}
        <div className="border-t border-[var(--color-border)] pt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="font-mono-meta text-[var(--color-muted)] block mb-2">
              Next Project
            </span>
            <Link
              to={`/work/${nextProject.slug}`}
              className="group inline-flex items-center gap-4 font-display text-3xl md:text-5xl font-bold hover:text-[var(--color-accent)] transition-colors"
            >
              <span>{nextProject.title}</span>
              <ArrowRight className="h-7 w-7 transition-transform group-hover:translate-x-2" />
            </Link>
          </div>
          <SweepButton to="/contact" variant="dark">
            INQUIRE SIMILAR
          </SweepButton>
        </div>
      </div>
    </article>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Reveal } from '../components/MotionPrimitives';
import { CustomCursor, SectionLabel } from '../components/EditorialUI';

const CATEGORIES = ['All', ...new Set(PROJECTS.map((p) => p.category))];

export default function WorkPage() {
  const [filter, setFilter] = useState('All');
  const [cursorActive, setCursorActive] = useState(false);

  const filtered =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="pt-28 pb-24 bg-[var(--color-bg)]">
      <CustomCursor active={cursorActive} label="View" />
      <div className="editorial-container">
        <SectionLabel
          number="02"
          title={`${String(PROJECTS.length).padStart(2, '0')} projects · 2024 — 2026`}
          heading="Selected work"
        />

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2.5 mb-14" role="tablist" aria-label="Filter projects">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`rounded-full border px-5 py-2 font-mono-meta transition-colors cursor-pointer ${
                  active
                    ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-bg)]'
                    : 'border-[var(--color-border-strong)] text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-14">
          {filtered.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.06}>
              <Link
                to={`/work/${project.slug}`}
                onMouseEnter={() => setCursorActive(true)}
                onMouseLeave={() => setCursorActive(false)}
                className="group block"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-editorial)] border border-[var(--color-border)] bg-[var(--token-x5qMuoOnZ)] mb-5 flex items-center justify-center">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between font-mono-meta text-[var(--color-muted)] mb-2">
                  <span>{project.type}</span>
                  <span>{project.year}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight group-hover:text-[var(--color-accent)] transition-colors">
                    {project.title}
                  </h2>
                  <ArrowRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-[var(--color-accent)]" />
                </div>
                <p className="text-[var(--color-muted)] text-sm md:text-base mt-2">
                  {project.description}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

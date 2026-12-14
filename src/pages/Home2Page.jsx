import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROJECTS, SITE_META } from '../data/portfolioData';
import { MaskedWordmark, Reveal } from '../components/MotionPrimitives';
import { MarqueeTicker, SectionLabel, StatusBadge, SweepButton } from '../components/EditorialUI';

export default function Home2Page() {
  const featured = PROJECTS.slice(0, 4);

  return (
    <div>
      {/* Alternate Full-Bleed Image Hero with Wordmark Overlaid */}
      <section className="relative min-h-screen flex flex-col justify-between bg-[var(--color-dark)] text-[var(--color-cream)] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1800&q=85"
          alt="Editorial fashion campaign directed by Souradeep"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-oxblood-deep)]/70 via-black/35 to-[var(--color-oxblood-deep)]/90" />

        <div className="editorial-container relative z-10 pt-28 pb-12 flex flex-col flex-1 justify-between">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono-meta">
            <span>(Home 02) Editorial Full-Bleed</span>
            <StatusBadge label={SITE_META.availability} dark />
          </div>

          <div className="my-auto py-12">
            <h1
              className="font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.88] text-[var(--color-cream)]"
              style={{ fontSize: 'var(--text-wordmark)' }}
            >
              <MaskedWordmark text="SOURADEEP" />
            </h1>
            <p className="mt-6 text-lg md:text-2xl max-w-xl text-[var(--color-cream)]/90 leading-relaxed">
              {SITE_META.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6 border-t border-white/20 pt-6">
            <div className="flex items-center gap-6 font-mono-meta">
              <Link to="/work" className="hover:text-[var(--color-accent)] transition-colors">
                ./work
              </Link>
              <Link to="/about" className="hover:text-[var(--color-accent)] transition-colors">
                ./about
              </Link>
              <Link to="/contact" className="hover:text-[var(--color-accent)] transition-colors">
                ./contact
              </Link>
            </div>
            <SweepButton to="/work" variant="cream">
              EXPLORE ARCHIVE
            </SweepButton>
          </div>
        </div>
      </section>

      <MarqueeTicker dark />

      <section className="section-py bg-[var(--color-bg)]">
        <div className="editorial-container">
          <SectionLabel
            number="01"
            title="Curated Plates"
            heading="Selected work"
            rightSlot={
              <SweepButton to="/work" variant="dark">
                VIEW ALL 06
              </SweepButton>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {featured.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.08}>
                <Link to={`/work/${project.slug}`} className="group block">
                  <div className="aspect-[16/10] overflow-hidden rounded-[var(--radius-editorial)] border border-[var(--color-border)] mb-4 bg-[var(--token-x5qMuoOnZ)] flex items-center justify-center">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-between font-mono-meta text-[var(--color-muted)] mb-1">
                    <span>{project.type}</span>
                    <span>{project.year}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-2xl font-bold">{project.title}</h3>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { JOURNAL_POSTS } from '../data/portfolioData';
import { Reveal } from '../components/MotionPrimitives';
import { SectionLabel } from '../components/EditorialUI';

export default function JournalPage() {
  return (
    <div className="pt-28 pb-24 bg-[var(--color-bg)]">
      <div className="editorial-container">
        <SectionLabel
          number="05"
          title="Editorial Essays"
          heading="Journal"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {JOURNAL_POSTS.map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 0.08}>
              <Link to={`/journal/${post.slug}`} className="group block">
                <div className="aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-editorial)] border border-[var(--color-border)] bg-[var(--color-surface)] mb-5">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-center justify-between font-mono-meta text-[var(--color-muted)] mb-2">
                  <span className="text-[var(--color-accent)]">{post.category}</span>
                  <span>
                    {post.date} · {post.readTime}
                  </span>
                </div>
                <h2 className="font-display text-2xl font-bold tracking-tight mb-2 group-hover:text-[var(--color-accent)] transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed mb-3">
                  {post.excerpt}
                </p>
                <span className="inline-flex items-center gap-1.5 font-mono-meta text-[var(--color-ink)] group-hover:text-[var(--color-accent)]">
                  <span>Read note</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

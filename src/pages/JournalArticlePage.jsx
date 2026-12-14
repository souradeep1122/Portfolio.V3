import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { JOURNAL_POSTS } from '../data/portfolioData';
import { Reveal } from '../components/MotionPrimitives';

export default function JournalArticlePage() {
  const { slug } = useParams();
  const post = JOURNAL_POSTS.find((p) => p.slug === slug) || JOURNAL_POSTS[0];
  const related = JOURNAL_POSTS.filter((p) => p.slug !== post.slug);

  return (
    <article className="pt-28 pb-24 bg-[var(--color-bg)]">
      <div className="editorial-container">
        <Link
          to="/journal"
          className="inline-flex items-center gap-2 font-mono-meta text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors mb-10"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Journal Notes</span>
        </Link>

        {/* Clean 680px Reading Width Header & Body */}
        <div className="max-w-[680px] mx-auto">
          <div className="flex items-center gap-3 font-mono-meta text-[var(--color-muted)] mb-4">
            <span className="text-[var(--color-accent)]">{post.category}</span>
            <span>·</span>
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>

          <h1
            className="font-display font-extrabold tracking-[-0.03em] leading-[1.02] text-[var(--color-ink)] mb-8"
            style={{ fontSize: 'clamp(34px, 5vw, 56px)' }}
          >
            {post.title}
          </h1>
        </div>

        <Reveal className="max-w-4xl mx-auto mb-12">
          <div className="aspect-[16/9] overflow-hidden rounded-[var(--radius-editorial)] border border-[var(--color-border)] bg-[var(--color-surface)]">
            <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
          </div>
        </Reveal>

        <div className="max-w-[680px] mx-auto space-y-8 text-lg leading-[1.75] text-[var(--color-ink)]">
          <p className="editorial-dropcap">{post.body[0]}</p>

          <blockquote className="border-l-2 border-[var(--color-accent)] pl-6 py-2 my-10 font-serif-editorial text-2xl md:text-3xl italic text-[var(--color-ink)]">
            &ldquo;{post.pullQuote}&rdquo;
          </blockquote>

          {post.body.slice(1).map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {/* Related Posts */}
        <div className="max-w-4xl mx-auto mt-20 pt-12 border-t border-[var(--color-border)]">
          <div className="font-mono-meta text-[var(--color-muted)] mb-6">Related Notes</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/journal/${item.slug}`}
                className="group block border border-[var(--color-border)] rounded-lg p-6 hover:border-[var(--color-accent)] transition-colors"
              >
                <div className="font-mono-meta text-[var(--color-muted)] mb-2">
                  {item.category} · {item.date}
                </div>
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-display text-xl font-bold group-hover:text-[var(--color-accent)] transition-colors">
                    {item.title}
                  </h2>
                  <ArrowUpRight className="h-4 w-4 shrink-0 mt-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

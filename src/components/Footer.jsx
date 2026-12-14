import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_META } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="bg-[var(--token-KIEFOFHiy)] px-3 sm:px-5 md:px-6 pt-3 sm:pt-5">
      <div className="bg-[var(--token-x5qMuoOnZ)] text-[var(--token-KIEFOFHiy)] pt-20 md:pt-28 pb-10 px-6 md:px-14">
        <div className="max-w-[1440px] mx-auto">
          {/* Centered Closing CTA */}
          <div className="text-center pb-20 md:pb-28">
            <h2
              className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.92] max-w-3xl mx-auto mb-10"
              style={{ fontSize: 'clamp(48px, 7.5vw, 112px)' }}
            >
              Let&apos;s bring ideas to life
            </h2>

            <Link to="/contact" className="inline-flex items-center gap-1.5 group">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--token-rb0fpAOnX)] text-[var(--token-KIEFOFHiy)] transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
              <span className="rounded-full bg-[var(--token-KIEFOFHiy)] text-[var(--token-x5qMuoOnZ)] px-7 py-3 font-mono-meta font-semibold transition-colors duration-300 group-hover:bg-white">
                CONTACT ME NOW
              </span>
            </Link>
          </div>

          {/* 3 Link Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 py-12 border-t border-[var(--token-rb0fpAOnX)] text-center sm:text-left">
            <div>
              <h3 className="font-mono-meta text-[var(--token-DIClcwZ5W)] mb-5">Essentials</h3>
              <ul className="space-y-2.5 font-display text-lg font-bold uppercase tracking-wide">
                <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
                <li><Link to="/work" className="hover:text-white transition-colors">My Work</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div className="sm:text-center">
              <h3 className="font-mono-meta text-[var(--token-DIClcwZ5W)] mb-5">Services</h3>
              <ul className="space-y-2.5 font-display text-lg font-bold uppercase tracking-wide">
                <li><Link to="/services" className="hover:text-white transition-colors">Web Design</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">UI/UX Design</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">Figma Design</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">Full-Stack Web Application Dev</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">System Design</Link></li>
              </ul>
            </div>

            <div className="sm:text-right">
              <h3 className="font-mono-meta text-[var(--token-DIClcwZ5W)] mb-5">Social</h3>
              <ul className="space-y-2.5 font-display text-lg font-bold uppercase tracking-wide">
                <li>
                  <a
                    href="https://www.linkedin.com/in/souradeep-saha-19571228a/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/souradeep1122"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="hover:text-white transition-colors"
                  >
                    Gmail
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="pt-8 border-t border-[var(--token-rb0fpAOnX)] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-meta text-[var(--token-DIClcwZ5W)]">
            <p>{SITE_META.copyright}</p>
            <div className="flex items-center gap-6">
              <Link to="/contact" className="hover:text-white transition-colors">Terms</Link>
              <Link to="/contact" className="hover:text-white transition-colors">Privacy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import {
  CERTIFICATIONS_LIST,
  CV_ADDITIONAL,
  CV_SKILLS,
  EDUCATION_TIMELINE,
  EXPERIENCE_TIMELINE,
  SITE_META,
} from '../data/portfolioData';
import { EASE_EDITORIAL, Reveal } from './MotionPrimitives';

export function CVModal({ isOpen, onClose }) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Souradeep Saha CV Viewer"
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
            className="relative flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[var(--token-rb0fpAOnX)] bg-[var(--token-x5qMuoOnZ)] text-[var(--token-KIEFOFHiy)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--token-rb0fpAOnX)] px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--token-rb0fpAOnX)] bg-[var(--token-lQBAWDLlY)]">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold uppercase tracking-tight leading-none">
                    {SITE_META.designer} — CV
                  </h3>
                  <p className="font-mono-meta text-[var(--token-DIClcwZ5W)] mt-1">
                    souradeepResume.pdf
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={SITE_META.cvPath}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--token-rb0fpAOnX)] px-3.5 py-2 font-mono-meta text-[var(--token-KIEFOFHiy)] hover:border-[var(--token-KIEFOFHiy)] hover:text-white transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Open Tab</span>
                </a>
                <a
                  href={SITE_META.cvPath}
                  download="Souradeep_Saha_CV.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--token-KIEFOFHiy)] px-4 py-2 font-mono-meta font-semibold text-[var(--token-x5qMuoOnZ)] hover:bg-white transition-colors"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV modal"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--token-rb0fpAOnX)] text-[var(--token-KIEFOFHiy)] hover:bg-[var(--token-KIEFOFHiy)] hover:text-[var(--token-x5qMuoOnZ)] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Embedded PDF */}
            <div className="flex-1 bg-[#1e1e1e]">
              <iframe
                src={`${SITE_META.cvPath}#view=FitH`}
                title="Souradeep Saha Resume PDF"
                className="h-full w-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ShowCVSection() {
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <section
      id="cv"
      className="section-py bg-[var(--token-x5qMuoOnZ)] text-[var(--token-KIEFOFHiy)] border-t border-[var(--token-rb0fpAOnX)]"
    >
      <div className="editorial-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[var(--token-rb0fpAOnX)]">
          <Reveal>
            <span className="font-mono-meta text-[var(--token-DIClcwZ5W)] block mb-3">
              (CV) Curriculum Vitae
            </span>
            <h2
              className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.95] text-[var(--token-KIEFOFHiy)]"
              style={{ fontSize: 'clamp(40px, 6vw, 88px)' }}
            >
              Resume &amp; Credentials
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setCvOpen(true)}
              className="inline-flex items-center gap-2.5 rounded-full bg-[var(--token-KIEFOFHiy)] px-7 py-3.5 font-mono-meta font-semibold text-[var(--token-x5qMuoOnZ)] shadow-lg hover:bg-white transition-colors cursor-pointer"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>SHOW CV</span>
            </button>
            <a
              href={SITE_META.cvPath}
              download="Souradeep_Saha_CV.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--token-rb0fpAOnX)] px-6 py-3.5 font-mono-meta text-[var(--token-KIEFOFHiy)] hover:border-[var(--token-KIEFOFHiy)] hover:text-white transition-colors"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>DOWNLOAD PDF</span>
            </a>
          </Reveal>
        </div>

        {/* CV Summary Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-12">
          {/* Experience & Education */}
          <Reveal className="lg:col-span-6 space-y-8">
            <div>
              <h3 className="font-mono-meta text-[var(--token-DIClcwZ5W)] mb-4">Experience</h3>
              <div className="space-y-4">
                {EXPERIENCE_TIMELINE.map((item) => (
                  <div
                    key={item.period + item.role}
                    className="rounded-xl border border-[var(--token-rb0fpAOnX)] bg-[var(--token-lQBAWDLlY)]/60 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="font-display text-xl font-bold uppercase">
                        {item.role}
                      </span>
                      <span className="font-mono-meta text-[var(--token-DIClcwZ5W)]">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--token-KIEFOFHiy)]/85 font-medium mb-2">
                      {item.company}
                    </p>
                    {item.summary && (
                      <p className="text-xs leading-relaxed text-[var(--token-DIClcwZ5W)]">
                        {item.summary}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-mono-meta text-[var(--token-DIClcwZ5W)] mb-4">Education</h3>
              <div className="space-y-3">
                {EDUCATION_TIMELINE.map((edu) => (
                  <div
                    key={edu.institution}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[var(--token-rb0fpAOnX)] pt-4"
                  >
                    <div>
                      <div className="font-display text-lg font-bold">{edu.institution}</div>
                      <div className="text-sm text-[var(--token-DIClcwZ5W)]">{edu.degree}</div>
                    </div>
                    <span className="font-mono-meta text-[var(--token-KIEFOFHiy)] shrink-0">
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Technical Skills, Certifications & Additional Info */}
          <Reveal delay={0.1} className="lg:col-span-6 space-y-8">
            <div>
              <h3 className="font-mono-meta text-[var(--token-DIClcwZ5W)] mb-4">Technical Skills</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CV_SKILLS.map((group) => (
                  <div
                    key={group.label}
                    className="rounded-xl border border-[var(--token-rb0fpAOnX)] bg-[var(--token-lQBAWDLlY)]/40 p-4"
                  >
                    <div className="font-mono-meta text-[var(--token-DIClcwZ5W)] mb-2.5">
                      {group.label}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-[var(--token-rb0fpAOnX)] px-2.5 py-1 text-xs text-[var(--token-KIEFOFHiy)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-mono-meta text-[var(--token-DIClcwZ5W)] mb-4">
                Courses &amp; Certifications
              </h3>
              <div className="space-y-3">
                {CERTIFICATIONS_LIST.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[var(--token-rb0fpAOnX)] pt-3.5"
                  >
                    <div>
                      <div className="font-display text-lg font-bold">{cert.title}</div>
                      <div className="text-sm text-[var(--token-DIClcwZ5W)]">{cert.issuer}</div>
                    </div>
                    <span className="font-mono-meta text-[var(--token-KIEFOFHiy)] shrink-0">
                      {cert.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-8 border-t border-[var(--token-rb0fpAOnX)] pt-4 text-sm">
              <div>
                <span className="font-mono-meta text-[var(--token-DIClcwZ5W)] block mb-1">
                  Languages
                </span>
                <span>{CV_ADDITIONAL.languages.join(' · ')}</span>
              </div>
              <div>
                <span className="font-mono-meta text-[var(--token-DIClcwZ5W)] block mb-1">
                  Interests
                </span>
                <span>{CV_ADDITIONAL.interests.join(' · ')}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <CVModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />
    </section>
  );
}

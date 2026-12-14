import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import {
  PROJECTS,
  SERVICES_HOME,
  SITE_META,
  STATS,
  TESTIMONIALS,
} from '../data/portfolioData';
import {
  CountUp,
  EASE_EDITORIAL,
  MaskedWordmark,
  Reveal,
} from '../components/MotionPrimitives';
import {
  CustomCursor,
  MarqueeTicker,
  SectionLabel,
  StatusBadge,
  SweepButton,
} from '../components/EditorialUI';
import FlutedColors from '../components/FlutedColors';
import LiquidRainbow from '../components/LiquidRainbow';
import { ShowCVSection } from '../components/CVViewer';

function StickyCaseStudyCard({ project, idx, total, onHoverChange }) {
  const cardRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 20%', 'end start'],
  });

  const targetScale = 1 - (total - 1 - idx) * 0.035;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={cardRef}
      className="sticky"
      style={{
        top: `${96 + idx * 18}px`,
        zIndex: idx + 1,
      }}
    >
      <motion.div
        style={prefersReduced ? {} : { scale }}
        className="origin-top"
      >
        <div
          onMouseEnter={() => onHoverChange(true)}
          onMouseLeave={() => onHoverChange(false)}
          className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-2xl border border-[var(--token-rb0fpAOnX)] bg-[var(--token-lQBAWDLlY)] p-5 md:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:border-[var(--token-KIEFOFHiy)]/45"
        >
          <Link
            to={`/work/${project.slug}`}
            className="lg:col-span-7 overflow-hidden rounded-xl aspect-[16/10] bg-[var(--token-x5qMuoOnZ)] flex items-center justify-center"
          >
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-contain transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
            />
          </Link>

          <div className="lg:col-span-5 flex flex-col justify-between space-y-5 py-2">
            <div>
              <span className="inline-block rounded-full bg-[var(--token-KIEFOFHiy)] px-3.5 py-1 font-mono-meta font-semibold text-[var(--token-x5qMuoOnZ)] mb-5">
                {project.year}
              </span>

              <Link to={`/work/${project.slug}`} className="block">
                <h3
                  className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.95] text-[var(--token-KIEFOFHiy)] mb-4 group-hover:text-white transition-colors"
                  style={{ fontSize: 'clamp(36px, 4.5vw, 68px)' }}
                >
                  {project.title}
                </h3>
              </Link>

              <div className="font-mono-meta text-[var(--token-DIClcwZ5W)] mb-3">
                {project.type}
              </div>

              <p className="text-sm uppercase tracking-[0.04em] text-[var(--token-DIClcwZ5W)] leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <Link
                to={`/work/${project.slug}`}
                className="inline-flex items-center gap-2 font-mono-meta text-[var(--token-KIEFOFHiy)] hover:text-white transition-colors"
              >
                <span>View case study</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--token-rb0fpAOnX)] px-3.5 py-1.5 font-mono-meta text-[var(--token-KIEFOFHiy)] hover:border-[var(--token-KIEFOFHiy)] hover:text-white transition-colors"
                >
                  <span>Live Site</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function HomePage() {
  const prefersReduced = useReducedMotion();
  const [cursorActive, setCursorActive] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isMobileShader, setIsMobileShader] = useState(false);

  useEffect(() => {
    const mqCards = window.matchMedia('(max-width: 639px)');
    const mqShader = window.matchMedia('(max-width: 767px)');
    const update = () => {
      setIsMobile(mqCards.matches);
      setIsMobileShader(mqShader.matches);
    };
    update();
    mqCards.addEventListener('change', update);
    mqShader.addEventListener('change', update);
    return () => {
      mqCards.removeEventListener('change', update);
      mqShader.removeEventListener('change', update);
    };
  }, []);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const fanCards = [
    { project: PROJECTS[1], rotate: -11, x: -165, y: 24, z: 1 },
    { project: PROJECTS[2], rotate: -5, x: -82, y: 10, z: 2 },
    { project: PROJECTS[3], rotate: 0, x: 0, y: 0, z: 5 },
    { project: PROJECTS[0], rotate: 6, x: 86, y: 12, z: 3 },
    { project: PROJECTS[4], rotate: 12, x: 168, y: 28, z: 1 },
  ];

  const nextTestimonial = () =>
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  const prevTestimonial = () =>
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <div className="bg-[var(--token-x5qMuoOnZ)] text-[var(--token-KIEFOFHiy)]">
      <CustomCursor active={cursorActive} label="View" />

      {/* 1. HERO (#013E37 + FlutedColors on Desktop / LiquidRainbow on Mobile + Barlow Condensed) */}
      <section className="relative min-h-screen pt-24 pb-12 md:pb-16 flex flex-col justify-between bg-[var(--token-x5qMuoOnZ)] text-[var(--token-KIEFOFHiy)] overflow-hidden">
        {isMobileShader ? (
          <LiquidRainbow animationSpeed={0.35} className="opacity-65" />
        ) : (
          <FlutedColors
            columns={12}
            colors={['#012924', '#013E37', '#0A7A6C', '#46B39D', '#FFEFB4']}
            className="opacity-75"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#013E37]/45 via-transparent to-[#013E37]/80"
        />

        <div className="editorial-container relative z-10 flex flex-col flex-1 justify-between">
          {/* Top Hero Metadata (Staggered Load + Interactive Hover) */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 font-mono-meta text-[var(--token-DIClcwZ5W)]">
            <motion.span
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_EDITORIAL }}
              whileHover={prefersReduced ? {} : { y: -2, color: '#FFEFB4' }}
              className="inline-flex items-center gap-1.5 cursor-default transition-colors"
            >
              <span>(Portfolio)</span>
              <span className="text-[var(--token-KIEFOFHiy)]">©2026</span>
            </motion.span>

            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE_EDITORIAL }}
              className="order-3 w-full md:order-none md:w-auto flex items-center justify-center gap-2 text-[var(--token-KIEFOFHiy)]/80"
            >
              {['MERN Stack', 'UI/UX', 'Figma'].map((item, i) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <motion.span
                    whileHover={prefersReduced ? {} : { y: -2, color: '#ffffff' }}
                    className="cursor-default transition-colors"
                  >
                    {item}
                  </motion.span>
                  {i < 2 && <span aria-hidden="true">·</span>}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_EDITORIAL }}
              whileHover={prefersReduced ? {} : { scale: 1.04 }}
            >
              <Link to="/contact" className="inline-block">
                <StatusBadge label={SITE_META.availability} dark />
              </Link>
            </motion.div>
          </div>

          {/* Giant Wordmark + Fanned Project Cards */}
          <div className="my-6 md:my-8 flex flex-col items-center">
            <h1
              className="font-wordmark font-extrabold uppercase tracking-[-0.02em] leading-[0.86] text-[var(--token-KIEFOFHiy)] text-center select-none w-full"
              style={{ fontSize: 'var(--text-wordmark)' }}
            >
              <MaskedWordmark text="NAMASTE" />
            </h1>

            <div className="mt-4 md:mt-2 mb-6">
              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--token-KIEFOFHiy)] px-4 py-1.5 font-mono-meta font-semibold text-[var(--token-x5qMuoOnZ)] shadow-md hover:bg-white transition-colors"
              >
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                <span>Selected Work</span>
              </Link>
            </div>

            {/* Fanned Project Cards */}
            <div className="relative h-[210px] sm:h-[260px] w-full max-w-xl flex items-center justify-center">
              {fanCards.map(({ project, rotate, x, y, z }, idx) => {
                const offsetX = isMobile ? Math.round(x * 0.48) : x;
                const offsetY = isMobile ? Math.round(y * 0.7) : y;
                return (
                <motion.div
                  key={project.slug}
                  initial={
                    prefersReduced
                      ? { opacity: 1, x: offsetX, y: offsetY, rotate }
                      : { opacity: 0, y: 60, x: 0, rotate: 0 }
                  }
                  animate={{ opacity: 1, x: offsetX, y: offsetY, rotate }}
                  transition={{
                    duration: 0.75,
                    delay: 0.25 + idx * 0.06,
                    ease: EASE_EDITORIAL,
                  }}
                  whileHover={
                    prefersReduced ? {} : { y: offsetY - 16, scale: 1.05, zIndex: 20 }
                  }
                  style={{ zIndex: z }}
                  className="absolute w-24 sm:w-40 aspect-[4/5] rounded-2xl overflow-hidden border-2 border-[var(--token-KIEFOFHiy)]/85 shadow-2xl bg-[var(--token-lQBAWDLlY)] cursor-pointer"
                >
                  <Link
                    to={`/work/${project.slug}`}
                    className="block h-full w-full"
                    aria-label={`View ${project.title}`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                </motion.div>
                );
              })}
            </div>
          </div>

          {/* Bottom Split: Intro Left & Statement/CTA Right */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end pt-6 border-t border-[var(--token-rb0fpAOnX)]">
            <div className="md:col-span-5 space-y-3">
              <p className="font-display text-2xl md:text-3xl font-bold uppercase tracking-tight text-[var(--token-KIEFOFHiy)]">
                Hi, I&apos;m Souradeep Saha
              </p>
              <p className="text-sm uppercase tracking-[0.04em] text-[var(--token-DIClcwZ5W)] max-w-sm leading-relaxed">
                A MERN Stack Developer &amp; UI/UX Designer building functional web apps and intuitive, user-centric digital experiences.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1 font-mono-meta">
                {SITE_META.socials.map((soc) => (
                  <a
                    key={soc.abbr}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--token-KIEFOFHiy)] hover:text-white transition-colors"
                  >
                    {soc.abbr}
                  </a>
                ))}
                <span className="opacity-30">|</span>
                <Link
                  to="/work"
                  className="text-[var(--token-KIEFOFHiy)] hover:text-white transition-colors"
                >
                  ./work
                </Link>
              </div>
            </div>

            <div className="md:col-span-7 md:text-right flex flex-col md:items-end gap-5">
              <p className="text-sm uppercase tracking-[0.06em] text-[var(--token-DIClcwZ5W)] max-w-md leading-relaxed">
                Strategy, typography and motion working together to make your brand unforgettable.
              </p>
              <div className="flex flex-wrap items-center gap-6 md:justify-end">
                <SweepButton to="/contact" variant="cream">
                  LET&apos;S TALK
                </SweepButton>
                <div className="text-left">
                  <span className="font-display text-3xl md:text-4xl font-extrabold text-[var(--token-KIEFOFHiy)]">
                    8.19
                  </span>
                  <span className="block font-mono-meta text-[var(--token-DIClcwZ5W)]">
                    B.Tech CGPA · UEM
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SKILLS MARQUEE */}
      <MarqueeTicker dark />

      {/* 3. (01) ABOUT — Dark #5a0c14 Manifesto + Cream Stats */}
      <section className="section-py bg-[var(--token-x5qMuoOnZ)] text-[var(--token-KIEFOFHiy)]">
        <div className="editorial-container">
          <Reveal>
            <p
              className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.95] text-[var(--token-KIEFOFHiy)]/45"
              style={{ fontSize: 'clamp(36px, 6.2vw, 92px)' }}
            >
              I BUILD FULL-STACK MERN APPLICATIONS AND INTUITIVE UI/UX EXPERIENCES THAT FEEL{' '}
              <span className="text-[var(--token-KIEFOFHiy)]">INTENTIONAL</span> FROM THE VERY FIRST CLICK.
            </p>
          </Reveal>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-16 pt-12 border-t border-[var(--token-rb0fpAOnX)]">
            {STATS.map((stat, idx) => (
              <Reveal key={stat.label} delay={idx * 0.08}>
                <div className="space-y-1">
                  <div className="font-display text-5xl md:text-7xl font-extrabold tracking-tight text-[var(--token-KIEFOFHiy)]">
                    <CountUp target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="font-mono-meta text-[var(--token-DIClcwZ5W)]">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. (02) FEATURED WORK — Sticky Stacked #6a1820 Editorial Cards */}
      <section className="section-py bg-[var(--token-x5qMuoOnZ)] text-[var(--token-KIEFOFHiy)]">
        <div className="editorial-container">
          <SectionLabel
            number="02"
            title="Case studies"
            heading="Selected work"
            dark
            rightSlot={
              <SweepButton to="/work" variant="cream">
                ALL PROJECTS
              </SweepButton>
            }
          />

          <div className="space-y-20 md:space-y-28 pb-10">
            {featuredProjects.map((project, idx) => (
              <StickyCaseStudyCard
                key={project.slug}
                project={project}
                idx={idx}
                total={featuredProjects.length}
                onHoverChange={setCursorActive}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4B. SHOW CV & CREDENTIALS */}
      <ShowCVSection />

      {/* 5. (03) SERVICES — Inverted #f0dd8d Cream/Gold Section with Load + Hover Animations */}
      <section className="section-py bg-[var(--token-KIEFOFHiy)] text-[var(--token-x5qMuoOnZ)]">
        <div className="editorial-container">
          <div className="mb-12 lg:mb-16 overflow-hidden">
            <motion.span
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
              className="font-mono-meta text-[var(--token-x5qMuoOnZ)]/75 block mb-3"
            >
              (03) Services
            </motion.span>
            <div className="overflow-hidden">
              <motion.h2
                initial={prefersReduced ? { y: 0 } : { y: '100%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.08, ease: EASE_EDITORIAL }}
                className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.95]"
                style={{ fontSize: 'clamp(40px, 6vw, 88px)' }}
              >
                What I can do for you
              </motion.h2>
            </div>
          </div>

          <div className="border-b border-[var(--token-x5qMuoOnZ)]/25">
            {SERVICES_HOME.map((service, idx) => (
              <motion.div
                key={service.num}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_EDITORIAL }}
                className="relative"
              >
                <motion.div
                  initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE_EDITORIAL }}
                  style={{ originX: 0 }}
                  className="h-px w-full bg-[var(--token-x5qMuoOnZ)]/25"
                />
                <Link
                  to="/services"
                  className="group relative overflow-hidden flex items-center justify-between gap-4 py-8 md:py-10 px-3 md:px-6 transition-colors duration-400 ease-[var(--ease-editorial)] before:absolute before:inset-0 before:bg-[var(--token-x5qMuoOnZ)] before:translate-y-full before:transition-transform before:duration-400 before:ease-[var(--ease-editorial)] hover:before:translate-y-0 hover:text-[var(--token-KIEFOFHiy)]"
                >
                  <div className="relative z-10 flex items-baseline gap-6 md:gap-12">
                    <span className="font-mono-meta opacity-75 transition-transform duration-300 group-hover:translate-x-1.5">
                      {service.num}
                    </span>

                    {/* Vertical Text Roll */}
                    <div
                      className="relative overflow-hidden"
                      style={{ height: 'clamp(34px, 4.8vw, 68px)' }}
                    >
                      <div className="transition-transform duration-400 ease-[var(--ease-editorial)] group-hover:-translate-y-1/2">
                        <div
                          className="font-display font-extrabold uppercase tracking-[-0.02em] leading-none flex items-center"
                          style={{
                            fontSize: 'clamp(30px, 4.5vw, 64px)',
                            height: 'clamp(34px, 4.8vw, 68px)',
                          }}
                        >
                          {service.title}
                        </div>
                        <div
                          aria-hidden="true"
                          className="font-serif-editorial italic font-normal leading-none flex items-center"
                          style={{
                            fontSize: 'clamp(30px, 4.5vw, 64px)',
                            height: 'clamp(34px, 4.8vw, 68px)',
                          }}
                        >
                          {service.title}
                        </div>
                      </div>
                    </div>
                  </div>

                  <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-current transition-all duration-350 ease-[var(--ease-editorial)] group-hover:scale-110 group-hover:rotate-45 group-hover:bg-[var(--token-KIEFOFHiy)] group-hover:text-[var(--token-x5qMuoOnZ)] group-hover:border-[var(--token-KIEFOFHiy)]">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. (04) TESTIMONIALS — #5a0c14 Section */}
      <section className="section-py bg-[var(--token-x5qMuoOnZ)] text-[var(--token-KIEFOFHiy)]">
        <div className="editorial-container">
          <SectionLabel
            number="04"
            title="What clients say"
            heading="Kind words"
            dark
            rightSlot={
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevTestimonial}
                  aria-label="Previous testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--token-rb0fpAOnX)] hover:bg-[var(--token-KIEFOFHiy)] hover:text-[var(--token-x5qMuoOnZ)] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextTestimonial}
                  aria-label="Next testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--token-rb0fpAOnX)] hover:bg-[var(--token-KIEFOFHiy)] hover:text-[var(--token-x5qMuoOnZ)] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 relative">
              <span
                aria-hidden="true"
                className="font-serif-editorial text-[120px] leading-none text-[var(--token-KIEFOFHiy)] opacity-30 select-none block -mb-10"
              >
                &ldquo;
              </span>
              <blockquote className="font-serif-editorial text-2xl sm:text-4xl md:text-5xl leading-[1.2] text-[var(--token-KIEFOFHiy)] mb-8">
                {TESTIMONIALS[activeTestimonial].quote}
              </blockquote>
              <div className="flex items-center gap-4">
                {TESTIMONIALS[activeTestimonial].avatar ? (
                  <img
                    src={TESTIMONIALS[activeTestimonial].avatar}
                    alt={TESTIMONIALS[activeTestimonial].name}
                    className="h-14 w-14 rounded-full object-cover border border-[var(--token-KIEFOFHiy)]/40"
                  />
                ) : (
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--token-KIEFOFHiy)]/40 bg-[var(--token-lQBAWDLlY)] font-display text-lg font-bold text-[var(--token-KIEFOFHiy)]">
                    {TESTIMONIALS[activeTestimonial].initials || 'SD'}
                  </span>
                )}
                <div>
                  <div className="font-display font-bold text-xl uppercase">
                    {TESTIMONIALS[activeTestimonial].name}
                  </div>
                  <div className="font-mono-meta text-[var(--token-DIClcwZ5W)]">
                    {TESTIMONIALS[activeTestimonial].role} ·{' '}
                    {TESTIMONIALS[activeTestimonial].company}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex lg:flex-col gap-3">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActiveTestimonial(idx)}
                  className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${idx === activeTestimonial
                    ? 'border-[var(--token-KIEFOFHiy)]/55 bg-[var(--token-lQBAWDLlY)]'
                    : 'border-[var(--token-rb0fpAOnX)] opacity-60 hover:opacity-100'
                    }`}
                >
                  <div className="font-display font-bold text-lg uppercase">{item.name}</div>
                  <div className="font-mono-meta text-[var(--token-DIClcwZ5W)]">
                    {item.company}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

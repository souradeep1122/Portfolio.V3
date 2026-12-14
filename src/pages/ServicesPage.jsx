import {
  PROCESS_STEPS,
  SERVICES_FULL,
} from '../data/portfolioData';
import { Reveal } from '../components/MotionPrimitives';
import { SectionLabel } from '../components/EditorialUI';

export default function ServicesPage() {
  return (
    <div className="pt-28 bg-[var(--color-bg)]">
      {/* Services 01-06 */}
      <section className="pb-20 md:pb-28">
        <div className="editorial-container">
          <SectionLabel
            number="03"
            title="Capabilities"
            heading="Services & craft"
          />

          <div className="border-b border-[var(--color-border)]">
            {SERVICES_FULL.map((service, idx) => (
              <Reveal key={service.num} delay={idx * 0.04}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 border-t border-[var(--color-border)] py-9 items-start">
                  <div className="lg:col-span-5 flex items-baseline gap-6">
                    <span className="font-mono-meta text-[var(--color-accent)]">
                      {service.num}
                    </span>
                    <h2 className="font-display text-2xl md:text-3xl font-bold">
                      {service.title}
                    </h2>
                  </div>
                  <div className="lg:col-span-4">
                    <p className="text-[var(--color-muted)] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <div className="lg:col-span-3 flex flex-wrap gap-2">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[var(--color-border-strong)] px-3 py-1 font-mono-meta text-[11px]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process 01-04 */}
      <section className="section-py bg-[var(--color-surface)]">
        <div className="editorial-container">
          <SectionLabel number="04" title="How we work" heading="Process" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 0.08}>
                <div className="border-t border-[var(--color-border-strong)] pt-6">
                  <span className="font-mono-meta text-[var(--color-accent)] block mb-3">
                    {step.num}
                  </span>
                  <h3 className="font-display text-2xl font-bold mb-3">{step.title}</h3>
                  <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

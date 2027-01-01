import { ABOUT_PARAGRAPHS, CORE_STRENGTHS, EXPERIENCE, PROFILE } from '../data/portfolio';
import { useReducedMotion } from '../hooks/usePreferences';
import { CheckIcon } from './Icons';
import BlurText from './reactbits/BlurText';
import CountUp from './reactbits/CountUp';
import { Reveal } from './Reveal';

export function AboutSection() {
  const reduced = useReducedMotion();

  return (
    <section id="about" className="py-20 sm:py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-7">
            <Reveal>
              <p className="font-mono text-xs font-medium tracking-[0.18em] text-sky-300">
                ABOUT ME
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl">
                {reduced ? (
                  'Backend rigor paired with practical interface craft.'
                ) : (
                  <BlurText
                    text="Backend rigor paired with practical interface craft."
                    delay={35}
                    animateBy="words"
                    direction="bottom"
                    trigger="load"
                    className="inline-flex flex-wrap"
                  />
                )}
              </h2>
            </Reveal>

            <Reveal delay={0.08} className="mt-6 space-y-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {ABOUT_PARAGRAPHS.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>

            <Reveal delay={0.14} className="mt-8 grid grid-cols-1 gap-5 border-t border-white/10 pt-6 text-sm sm:flex sm:flex-wrap sm:items-center sm:gap-6">
              <div>
                <span className="block font-mono text-[11px] tracking-wider text-slate-400">BASE</span>
                <span className="mt-1 block font-medium text-white">{PROFILE.location}</span>
              </div>
              <span className="hidden h-8 w-px bg-white/10 sm:inline-block" aria-hidden="true" />
              <div>
                <span className="block font-mono text-[11px] tracking-wider text-slate-400">FOCUS</span>
                <span className="mt-1 block font-medium text-white">Laravel SaaS &amp; REST APIs</span>
              </div>
              <span className="hidden h-8 w-px bg-white/10 sm:inline-block" aria-hidden="true" />
              <div>
                <span className="block font-mono text-[11px] tracking-wider text-slate-400">LANGUAGES</span>
                <span className="mt-1 block font-medium text-white">
                  {PROFILE.languages.join(' · ')}
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="min-w-0 lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-surface-1/75 p-5 sm:p-8">
              <h3 className="text-lg font-semibold text-white">Core Strengths</h3>
              <p className="mt-1 text-sm text-slate-400">
                What teams rely on me to own from schema to deployment.
              </p>
              <ul className="mt-6 space-y-3.5 text-sm text-slate-200">
                {CORE_STRENGTHS.map((strength) => (
                  <li key={strength} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className="leading-snug">{strength}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  const reduced = useReducedMotion();
  const exp = EXPERIENCE[0];

  return (
    <section
      id="experience"
      className="border-t border-white/10 bg-surface-1/40 py-20 sm:py-24 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="min-w-0">
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-emerald-300">
              EXPERIENCE
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {exp.role}
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-2.5 text-sm">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                Product: {exp.product}
              </span>
              <span className="text-slate-400">Multi-Tenant Field-Force SaaS</span>
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {exp.summary}
            </p>
          </div>
          <div className="shrink-0 font-mono text-xs text-slate-400 md:text-right">
            <div className="text-sm font-semibold text-white">{exp.company}</div>
            <div className="mt-1">{exp.period}</div>
          </div>
        </Reveal>

        {/* Key metrics strip */}
        <Reveal
          delay={0.08}
          className="mt-10 grid grid-cols-1 gap-6 border-y border-white/10 py-8 sm:grid-cols-3"
        >
          {exp.metrics.map((metric) => (
            <div key={metric.label}>
              <div className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {reduced ? (
                  `${metric.prefix ?? ''}${metric.value.toLocaleString()}${metric.suffix}`
                ) : (
                  <CountUp
                    to={metric.value}
                    from={metric.prefix ? 7 : 0}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                    separator=","
                    duration={1.5}
                    trigger="load"
                  />
                )}
              </div>
              <p className="mt-1 text-sm text-slate-400">{metric.label}</p>
            </div>
          ))}
        </Reveal>

        {/* Animated timeline of contributions */}
        <div className="relative mt-12 pl-7 sm:pl-9">
          <div
            className="absolute bottom-2 left-2.5 top-2 w-px bg-gradient-to-b from-sky-400/70 via-emerald-400/40 to-transparent sm:left-3"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {exp.highlights.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05} className="relative">
                <span
                  className="absolute -left-[23px] top-1.5 h-3 w-3 rounded-full border-2 border-sky-400 bg-surface-0 sm:-left-[29px]"
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <span className="rounded-md border border-sky-400/25 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-300">
                    {item.tag}
                  </span>
                  <h3 className="text-base font-semibold text-white sm:text-lg">{item.title}</h3>
                </div>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  {item.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.12} className="mt-10 flex flex-wrap gap-2">
          {exp.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-slate-200"
            >
              {tech}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

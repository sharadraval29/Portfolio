import { EDUCATION, PROFILE } from '../data/portfolio';
import { ArrowUpIcon, BrandMark, GithubIcon, LinkedInIcon, MailIcon } from './Icons';
import { Reveal } from './Reveal';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-t border-white/10 bg-surface-1/40 py-20 sm:py-24 md:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <p className="font-mono text-xs font-medium tracking-[0.18em] text-sky-300">
            EDUCATION
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Academic foundation
          </h2>
        </Reveal>

        <div className="relative mt-12 pl-7 sm:pl-9">
          <div
            className="absolute bottom-2 left-2.5 top-2 w-px bg-gradient-to-b from-sky-400/60 via-white/15 to-transparent sm:left-3"
            aria-hidden="true"
          />
          <div className="space-y-8">
            {EDUCATION.map((item, idx) => (
              <Reveal key={item.degree} delay={idx * 0.05} className="relative">
                <span
                  className={`absolute -left-[23px] top-1.5 h-3 w-3 rounded-full border-2 bg-surface-0 sm:-left-[29px] ${
                    item.current ? 'border-emerald-400' : 'border-slate-500'
                  }`}
                  aria-hidden="true"
                />
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="text-lg font-bold text-white sm:text-xl">{item.degree}</h3>
                    <p className="mt-1 text-sm text-slate-300">{item.institution}</p>
                    {item.detail && (
                      <p className="mt-2 text-sm text-slate-400">{item.detail}</p>
                    )}
                  </div>
                  <span
                    className={`shrink-0 self-start rounded-full border px-3 py-1 font-mono text-xs font-medium ${
                      item.current
                        ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300'
                        : 'border-white/15 bg-white/[0.03] text-slate-300'
                    }`}
                  >
                    {item.period}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#04070d] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#top"
              className="inline-flex min-h-[40px] items-center gap-2.5 text-lg font-bold tracking-tight text-white"
            >
              <BrandMark className="h-7 w-7" />
              <span>
                Sharad<span className="text-sky-400">.Dev</span>
              </span>
            </a>
            <p className="mt-2 text-sm text-slate-400">
              {PROFILE.role} · {PROFILE.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
            <a href="#about" className="inline-flex min-h-[38px] items-center transition-colors hover:text-white">
              About
            </a>
            <a href="#experience" className="inline-flex min-h-[38px] items-center transition-colors hover:text-white">
              Experience
            </a>
            <a href="#skills" className="inline-flex min-h-[38px] items-center transition-colors hover:text-white">
              Skills
            </a>
            <a href="#projects" className="inline-flex min-h-[38px] items-center transition-colors hover:text-white">
              Projects
            </a>
            <a href="#contact" className="inline-flex min-h-[38px] items-center transition-colors hover:text-white">
              Contact
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-sky-400/35 hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-sky-400/35 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-sky-400/35 hover:text-white"
            >
              <MailIcon className="h-4 w-4" />
            </a>
            <a
              href="#top"
              aria-label="Back to top"
              className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-200 transition-colors hover:border-emerald-400/40 hover:text-white"
            >
              <ArrowUpIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>&copy; {year} {PROFILE.name}. All rights reserved.</p>
          <p>
            Interactive components crafted with{' '}
            <a
              href="https://reactbits.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 underline decoration-white/25 underline-offset-2 transition-colors hover:text-white"
            >
              React Bits
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}

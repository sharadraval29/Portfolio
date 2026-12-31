import { TECH_MARQUEE } from '../data/portfolio';
import { useReducedMotion } from '../hooks/usePreferences';
import { TechIcon } from './Icons';
import LogoLoop, { type LogoItem } from './reactbits/LogoLoop';

export function TechMarquee() {
  const reduced = useReducedMotion();

  const logos: LogoItem[] = TECH_MARQUEE.map((item) => ({
    node: (
      <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-sky-400/35 hover:text-white">
        <span style={{ color: item.accent }}>
          <TechIcon name={item.iconKey} className="h-4 w-4" />
        </span>
        <span>{item.name}</span>
      </span>
    ),
    title: item.name,
  }));

  if (reduced) {
    return (
      <div
        className="border-y border-white/10 bg-surface-1/60 py-6"
        aria-label="Technologies used by Sharad Raval"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-3 px-6">
          {TECH_MARQUEE.map((item) => (
            <span
              key={item.name}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-slate-200"
            >
              <span style={{ color: item.accent }}>
                <TechIcon name={item.iconKey} className="h-4 w-4" />
              </span>
              {item.name}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="border-y border-white/10 bg-[#070b14] py-6"
      aria-label="Technologies used by Sharad Raval"
    >
      <LogoLoop
        logos={logos}
        speed={46}
        direction="left"
        logoHeight={40}
        gap={16}
        pauseOnHover
        hoverSpeed={0}
        fadeOut
        fadeOutWidth={56}
        fadeOutColor="#070b14"
        scaleOnHover={false}
        intro={false}
        ariaLabel="Technology stack marquee"
      />
    </div>
  );
}

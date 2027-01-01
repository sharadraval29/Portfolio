import { motion } from 'motion/react';
import { useState } from 'react';
import { SKILL_CATEGORIES, SKILLS, type SkillCategory } from '../data/portfolio';
import { useReducedMotion } from '../hooks/usePreferences';
import { TechIcon } from './Icons';
import SpotlightCard from './reactbits/SpotlightCard';
import { Reveal } from './Reveal';

export function SkillsSection() {
  const [activeCat, setActiveCat] = useState<SkillCategory>('all');
  const reduced = useReducedMotion();

  const filtered =
    activeCat === 'all' ? SKILLS : SKILLS.filter((skill) => skill.category === activeCat);

  return (
    <section id="skills" className="border-t border-white/10 py-20 sm:py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-sky-300">
              TECHNICAL STACK
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Tools I ship production software with
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
              Focused on reliable Laravel backends, fast relational databases, and clean interfaces.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex w-full flex-wrap gap-1 rounded-2xl border border-white/10 bg-surface-1/80 p-1.5 sm:w-auto sm:shrink-0"
          >
            {SKILL_CATEGORIES.map((cat) => {
              const selected = activeCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCat(cat.id)}
                  className={`relative min-h-[38px] flex-1 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-semibold transition-colors sm:flex-none sm:px-3.5 sm:text-sm ${
                    selected ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 32 }
                      }
                      className="absolute inset-0 z-0 rounded-xl border border-sky-400/35 bg-sky-500/20"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((skill) => (
            <SpotlightCard
              key={skill.name}
              spotlightColor={`${skill.accent}33`}
              intensity={0.7}
              spotlightSize={240}
              borderGlow={0.45}
              proximity={160}
              theme="dark"
              className="rb-spotlight-surface min-w-0 rounded-2xl p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]"
                  style={{ color: skill.accent }}
                >
                  <TechIcon name={skill.iconKey} className="h-5 w-5" />
                </div>
                <span className="font-mono text-[10px] tracking-wider text-slate-400">
                  {skill.categoryLabel.toUpperCase()}
                </span>
              </div>
              <h3 className="mt-5 text-base font-semibold text-white">{skill.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{skill.description}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}

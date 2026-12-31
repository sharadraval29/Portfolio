import { motion } from 'motion/react';
import { useState } from 'react';
import {
  CAPABILITIES,
  PROFILE,
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { useReducedMotion } from '../hooks/usePreferences';
import { ArrowRightIcon, ArrowUpRightIcon, GithubIcon } from './Icons';
import { ProjectModal } from './ProjectModal';
import { ProjectPreview } from './ProjectPreview';
import SpotlightCard from './reactbits/SpotlightCard';
import { Reveal } from './Reveal';

export function ProjectsSection() {
  const [activeCat, setActiveCat] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const reduced = useReducedMotion();

  const filtered =
    activeCat === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === activeCat);

  return (
    <>
      <section
        id="projects"
        className="border-t border-white/10 bg-surface-1/40 py-24 md:py-28"
      >
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.18em] text-emerald-300">
                SELECTED WORK
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Featured Projects
              </h2>
              <p className="mt-3 max-w-2xl text-slate-300">
                From multi-industry booking platforms and multi-tenant workspaces to Flutter UI
                studies.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-surface-0/80 p-1.5"
              >
                {PROJECT_CATEGORIES.map((cat) => {
                  const selected = activeCat === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveCat(cat.id)}
                      className={`relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                        selected ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="project-filter-pill"
                          transition={
                            reduced
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 420, damping: 32 }
                          }
                          className="absolute inset-0 z-0 rounded-xl border border-emerald-400/35 bg-emerald-500/20"
                        />
                      )}
                      <span className="relative z-10">{cat.label}</span>
                    </button>
                  );
                })}
              </div>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 transition-colors hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
                More on GitHub
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <SpotlightCard
                key={project.id}
                spotlightColor={`${project.accent}2d`}
                intensity={0.75}
                spotlightSize={300}
                borderGlow={0.5}
                proximity={180}
                theme="dark"
                className="rb-spotlight-surface group flex h-full flex-col rounded-2xl p-5"
              >
                <ProjectPreview type={project.previewType} accent={project.accent} />

                <div className="mt-5 flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-[11px] font-medium tracking-wider"
                    style={{ color: project.accent }}
                  >
                    {project.domain.toUpperCase()}
                  </span>
                  {project.note && (
                    <span className="rounded border border-white/15 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300">
                      {project.note}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 text-xl font-bold tracking-tight text-white">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-slate-400">{project.subtitle}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                  {project.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/12 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 4 && (
                    <span className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-slate-400">
                      +{project.stack.length - 4}
                    </span>
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 transition-colors hover:text-white"
                  >
                    View case study
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} on GitHub`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                  >
                    <GithubIcon className="h-4 w-4" />
                  </a>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities band with clean editorial top rules instead of card boxes */}
      <section className="border-t border-white/10 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 md:grid-cols-3 md:gap-12">
            {CAPABILITIES.map((cap, idx) => (
              <Reveal key={cap.number} delay={idx * 0.06} className="border-t border-white/15 pt-6">
                <span className="font-mono text-xs font-semibold text-sky-300">{cap.number}</span>
                <h3 className="mt-3 text-xl font-bold text-white">{cap.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{cap.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}

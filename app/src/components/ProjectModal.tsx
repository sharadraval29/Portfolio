import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import type { ProjectItem } from '../data/portfolio';
import { useReducedMotion } from '../hooks/usePreferences';
import { ArrowUpRightIcon, CheckIcon, CloseIcon, GithubIcon } from './Icons';
import { ProjectPreview } from './ProjectPreview';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0a1220] p-5 shadow-2xl sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-xs font-medium tracking-[0.14em] text-sky-300">
                  {project.domain.toUpperCase()}
                  {project.liveUrl ? ' · LIVE ON VERCEL' : project.note ? ` · ${project.note.toUpperCase()}` : ''}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 text-2xl font-bold text-white"
                >
                  {project.title}
                </h3>
                <p className="mt-0.5 text-sm text-slate-400">{project.subtitle}</p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4">
              <ProjectPreview type={project.previewType} accent={project.accent} />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">{project.summary}</p>

            <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <h4 className="text-sm font-semibold text-white">{project.caseStudyTitle}</h4>
              <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-300">
                {project.caseStudyPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4">
              <p className="mb-2 font-mono text-[11px] tracking-wider text-slate-400">
                TECHNOLOGIES
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
                  >
                    Open Live Site
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors ${
                    project.liveUrl
                      ? 'border border-white/15 bg-white/[0.05] text-white hover:bg-white/10'
                      : 'bg-blue-600 text-white hover:bg-blue-500'
                  }`}
                >
                  <GithubIcon className="h-4 w-4" />
                  {project.githubUrl.split('/').length > 4 ? 'View Source' : 'GitHub Profile'}
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { lazy, Suspense } from 'react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolio';
import { useReducedMotion, useWebGLSupport } from '../hooks/usePreferences';
import {
  ArrowRightIcon,
  DownloadIcon,
  GithubIcon,
  LinkedInIcon,
} from './Icons';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';
import DecryptedText from './reactbits/DecryptedText';
import Magnet from './reactbits/Magnet';
import ShinyText from './reactbits/ShinyText';

const LightRays = lazy(() => import('./reactbits/LightRays'));

export function Hero() {
  const reduced = useReducedMotion();
  const webglOk = useWebGLSupport();

  return (
    <section
      id="top"
      className="relative flex min-h-[82dvh] items-center overflow-x-clip pb-16 pt-28 sm:min-h-[88dvh] sm:pt-32 md:pb-24 md:pt-36"
      style={{ isolation: 'isolate' }}
    >
      {/* Isolated background layer with CSS fallback and optional WebGL LightRays */}
      <div className="hero-backdrop" aria-hidden="true">
        {webglOk && !reduced && (
          <WebGLErrorBoundary>
            <Suspense fallback={null}>
              <LightRays
                raysOrigin="top-center"
                raysColor="#5ab4ff"
                raysSpeed={0.35}
                lightSpread={1.15}
                rayLength={2.1}
                raySharpness={0.45}
                glow={0.55}
                haze={0.42}
                atmosphere={0.35}
                intensity={0.85}
                fadeDistance={1.05}
                saturation={0.9}
                followMouse
                mouseInfluence={0.07}
                cursorShadow={false}
                clickPulse={false}
                intro={false}
                opacity={0.78}
                maxDevicePixelRatio={1}
              />
            </Suspense>
          </WebGLErrorBoundary>
        )}
        <div className="hero-vignette" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 text-center sm:px-6">
        <p className="mb-5 font-mono text-[11px] font-medium tracking-[0.18em] text-emerald-300/95 sm:text-xs">
          {reduced ? (
            PROFILE.headlineTag
          ) : (
            <DecryptedText
              text={PROFILE.headlineTag}
              animateOn="hover"
              speed={40}
              maxIterations={8}
              revealDirection="start"
            />
          )}
        </p>

        {/* Primary H1 rendered immediately without hiding opacity for optimal LCP */}
        <h1
          className="font-extrabold tracking-[-0.03em] text-white leading-[1.06]"
          style={{ fontSize: 'clamp(2.35rem, 1.35rem + 4.4vw, 5rem)' }}
        >
          {PROFILE.name}
        </h1>

        <div
          className="mt-4 font-semibold tracking-tight"
          style={{ fontSize: 'clamp(1.15rem, 0.9rem + 1.2vw, 1.85rem)' }}
        >
          {reduced ? (
            <span className="text-sky-300">Full Stack Developer · Laravel &amp; PHP</span>
          ) : (
            <ShinyText
              text="Full Stack Developer · Laravel & PHP"
              color="#93c5fd"
              shineColor="#e2f7f1"
              speed={4.5}
              shineWidth={120}
              className="font-semibold"
            />
          )}
        </div>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
        >
          {PROFILE.summary}
        </motion.p>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
        >
          <Magnet
            disabled={reduced}
            padding={40}
            magnetStrength={4}
            maxOffset={8}
            wrapperClassName="w-full sm:w-auto"
            innerClassName="w-full sm:w-auto"
          >
            <a
              href="#projects"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-colors hover:bg-blue-500 sm:w-auto"
            >
              View Projects
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </Magnet>

          <Magnet
            disabled={reduced}
            padding={32}
            magnetStrength={5}
            maxOffset={6}
            wrapperClassName="w-full sm:w-auto"
            innerClassName="w-full sm:w-auto"
          >
            <a
              href={PROFILE.resumeUrl}
              download="Sharad_Raval_Resume.pdf"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-xl border border-white/20 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/35 hover:bg-white/[0.09] sm:w-auto"
            >
              <DownloadIcon className="h-4 w-4" />
              Download Résumé
            </a>
          </Magnet>

          <a
            href="#contact"
            className="inline-flex min-h-[44px] items-center justify-center px-3 py-2.5 text-sm font-medium text-sky-300 transition-colors hover:text-white"
          >
            Get in touch
          </a>
        </motion.div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-slate-300">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 transition-colors hover:text-white"
          >
            <GithubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 transition-colors hover:text-white"
          >
            <LinkedInIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
          <span className="hidden h-3.5 w-px bg-white/15 sm:inline-block" aria-hidden="true" />
          <span className="text-xs text-slate-400">Open to full-time &amp; freelance work</span>
        </div>
      </div>
    </section>
  );
}

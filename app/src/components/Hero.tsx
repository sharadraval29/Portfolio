import { lazy, Suspense } from 'react';
import { motion } from 'motion/react';
import { EXPERIENCE, PROFILE } from '../data/portfolio';
import { useReducedMotion, useWebGLSupport } from '../hooks/usePreferences';
import {
  ArrowRightIcon,
  DownloadIcon,
  GithubIcon,
  LinkedInIcon,
} from './Icons';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';
import BorderGlow from './reactbits/BorderGlow';
import CountUp from './reactbits/CountUp';
import DecryptedText from './reactbits/DecryptedText';
import Magnet from './reactbits/Magnet';
import ShinyText from './reactbits/ShinyText';

const LightRays = lazy(() => import('./reactbits/LightRays'));

export function Hero() {
  const reduced = useReducedMotion();
  const webglOk = useWebGLSupport();
  const currentExp = EXPERIENCE[0];

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] items-center overflow-x-clip pb-16 pt-32 md:pb-24 md:pt-36"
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

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: primary typography & CTAs */}
          <div className="lg:col-span-7">
            <p className="mb-5 font-mono text-xs font-medium tracking-[0.18em] text-emerald-300/95">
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
            <h1 className="text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.5rem] lg:leading-[1.04]">
              {PROFILE.name}
            </h1>

            <div className="mt-4 text-xl font-semibold tracking-tight sm:text-2xl md:text-[1.75rem]">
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
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              {PROFILE.summary}
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Magnet disabled={reduced} padding={40} magnetStrength={4} maxOffset={8}>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-colors hover:bg-blue-500"
                >
                  View Projects
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              </Magnet>

              <Magnet disabled={reduced} padding={32} magnetStrength={5} maxOffset={6}>
                <a
                  href={PROFILE.resumeUrl}
                  download="Sharad_Raval_Resume.pdf"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/35 hover:bg-white/[0.09]"
                >
                  <DownloadIcon className="h-4 w-4" />
                  Download Résumé
                </a>
              </Magnet>

              <a
                href="#contact"
                className="px-3 py-3 text-sm font-medium text-sky-300 transition-colors hover:text-white"
              >
                Get in touch
              </a>
            </motion.div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-slate-300">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <span className="hidden h-3.5 w-px bg-white/15 sm:inline-block" aria-hidden="true" />
              <span className="text-xs text-slate-400">Open to full-time &amp; freelance work</span>
            </div>
          </div>

          {/* Right column: signature UpTeams production highlight card with BorderGlow */}
          <motion.aside
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
            aria-label="Current production experience"
          >
            <BorderGlow
              borderRadius={24}
              backgroundColor="#091120"
              glowColor="198 86 64"
              colors={['#38bdf8', '#34d399', '#60a5fa']}
              glowIntensity={0.75}
              glowRadius={36}
              edgeSensitivity={35}
              fillOpacity={0.35}
              animated={!reduced}
              className="w-full shadow-soft"
            >
              <div className="p-7 sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-emerald-300">
                    PRODUCTION SAAS
                  </p>
                  <span className="font-mono text-[11px] text-slate-400">{currentExp.period}</span>
                </div>

                <h2 className="mt-4 text-3xl font-bold tracking-tight text-white">UpTeams</h2>
                <p className="mt-1 text-sm text-slate-300">
                  {currentExp.role} · {currentExp.company}
                </p>

                <dl className="my-7 grid grid-cols-2 gap-6 border-y border-white/10 py-6">
                  <div>
                    <dt className="text-xs font-medium text-slate-400">Clients</dt>
                    <dd className="mt-1 text-3xl font-bold tracking-tight text-white">
                      {reduced ? (
                        '100+'
                      ) : (
                        <CountUp to={100} duration={1.4} suffix="+" trigger="load" />
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-400">Active Users</dt>
                    <dd className="mt-1 text-3xl font-bold tracking-tight text-white">
                      {reduced ? (
                        '2,500+'
                      ) : (
                        <CountUp to={2500} separator="," duration={1.6} suffix="+" trigger="load" />
                      )}
                    </dd>
                  </div>
                </dl>

                <p className="text-sm leading-relaxed text-slate-300">
                  Upgraded the live production platform from{' '}
                  <strong className="font-semibold text-white">Laravel 7 to 13</strong>, implemented{' '}
                  <strong className="font-semibold text-white">Redis</strong> caching, and optimized
                  MySQL/MariaDB queries across CRM, HRM, and task modules.
                </p>

                <a
                  href="#experience"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sky-300 transition-colors hover:text-white"
                >
                  View experience timeline
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </BorderGlow>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

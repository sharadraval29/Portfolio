import { type FormEvent, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { useReducedMotion } from '../hooks/usePreferences';
import {
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  GithubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from './Icons';
import BorderGlow from './reactbits/BorderGlow';
import Magnet from './reactbits/Magnet';
import { Reveal } from './Reveal';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const reduced = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Laravel / Backend Project');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'ready' | 'copied'>('idle');
  const [emailCopied, setEmailCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 15) {
      next.message = 'Please share a brief note (at least 15 characters).';
    }
    return next;
  };

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(`[Portfolio] ${topic} — ${name.trim()}`);
    const body = encodeURIComponent(
      `Hi Sharad,\n\n${message.trim()}\n\nBest regards,\n${name.trim()}\n${email.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle');
      return;
    }
    setStatus('ready');
    window.location.href = buildMailtoUrl();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2400);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleCopyDraft = async () => {
    const draft = `To: ${PROFILE.email}\nSubject: [Portfolio] ${topic} — ${name.trim()}\n\nHi Sharad,\n\n${message.trim()}\n\nBest regards,\n${name.trim()}\n${email.trim()}`;
    try {
      await navigator.clipboard.writeText(draft);
      setStatus('copied');
      window.setTimeout(() => setStatus('ready'), 2600);
    } catch {
      setStatus('ready');
    }
  };

  return (
    <section id="contact" className="overflow-x-clip border-t border-white/10 py-20 sm:py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <BorderGlow
            borderRadius={28}
            backgroundColor="#08101e"
            glowColor="198 86 64"
            colors={['#38bdf8', '#34d399', '#60a5fa']}
            glowIntensity={0.65}
            glowRadius={40}
            edgeSensitivity={30}
            fillOpacity={0.28}
            animated={!reduced}
            className="w-full"
          >
            <div className="grid gap-8 p-5 sm:gap-10 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
              {/* Left info column */}
              <div className="flex min-w-0 flex-col justify-between lg:col-span-5">
                <div>
                  <p className="font-mono text-xs font-medium tracking-[0.18em] text-emerald-300">
                    CONTACT
                  </p>
                  <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl">
                    Let’s build something meaningful
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    If you need a reliable developer for a Laravel application, major-version
                    upgrade, REST API, or operational dashboard, I’m ready to contribute.
                  </p>

                  <div className="mt-8 space-y-4 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 sm:flex-nowrap sm:px-4">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="inline-flex min-w-0 items-center gap-2 text-[13px] text-slate-200 transition-colors hover:text-white sm:gap-2.5 sm:text-sm"
                      >
                        <MailIcon className="h-4 w-4 shrink-0 text-sky-400" />
                        <span className="truncate">{PROFILE.email}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        {emailCopied ? (
                          <>
                            <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
                            Copied
                          </>
                        ) : (
                          <>
                            <CopyIcon className="h-3.5 w-3.5" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>

                    <a
                      href={`tel:${PROFILE.phone}`}
                      className="flex min-h-[46px] items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-slate-200 transition-colors hover:border-sky-400/35 hover:text-white"
                    >
                      <PhoneIcon className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span>+91 {PROFILE.phone}</span>
                    </a>

                    <div className="flex items-center gap-3 px-1 text-slate-400">
                      <MapPinIcon className="h-4 w-4 shrink-0 text-slate-400" />
                      <span>{PROFILE.locationFull}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-2.5 border-t border-white/10 pt-6 sm:gap-3">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-sky-400/40 hover:bg-white/[0.08]"
                  >
                    <LinkedInIcon className="h-4 w-4 text-sky-400" />
                    LinkedIn
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-sky-400/40 hover:bg-white/[0.08]"
                  >
                    <GithubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.resumeUrl}
                    download="Sharad_Raval_Resume.pdf"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-emerald-400/40 hover:bg-white/[0.08]"
                  >
                    <DownloadIcon className="h-4 w-4 text-emerald-400" />
                    Résumé
                  </a>
                </div>
              </div>

              {/* Right validated form column */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="min-w-0 space-y-4 rounded-2xl border border-white/10 bg-[#050a14]/75 p-4 sm:p-7 lg:col-span-7"
                aria-label="Send a message to Sharad Raval"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-slate-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-sky-400 focus:outline-none"
                    />
                    {errors.name && (
                      <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-rose-300">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-slate-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-sky-400 focus:outline-none"
                    />
                    {errors.email && (
                      <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-rose-300">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0b1324] px-4 py-2.5 text-sm text-white transition-colors focus:border-sky-400 focus:outline-none"
                  >
                    <option value="Laravel / Backend Project">Laravel / Backend Project</option>
                    <option value="Full-Time Opportunity">Full-Time Opportunity</option>
                    <option value="Laravel Version Upgrade">Laravel Version Upgrade</option>
                    <option value="API / Dashboard Build">API / Dashboard Build</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label htmlFor="contact-message" className="text-xs font-medium text-slate-300">
                      Message
                    </label>
                    <span className="font-mono text-[11px] text-slate-500">
                      {message.length} chars
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Tell me briefly about the role, project scope, or timeline..."
                    className="w-full resize-y rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-sky-400 focus:outline-none"
                  />
                  {errors.message && (
                    <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-rose-300">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <Magnet disabled={reduced} padding={28} magnetStrength={5} maxOffset={6}>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                    >
                      <MailIcon className="h-4 w-4" />
                      Compose Email Draft
                    </button>
                  </Magnet>
                  <p className="text-xs text-slate-400">
                    Opens your email app with no data stored on third-party servers.
                  </p>
                </div>

                {(status === 'ready' || status === 'copied') && (
                  <div
                    role="status"
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-xs text-emerald-200"
                  >
                    <span>
                      {status === 'copied'
                        ? 'Draft copied to clipboard — paste it into any email client.'
                        : 'Opening your email client with the draft ready.'}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1.5 font-semibold text-white underline underline-offset-2 hover:text-emerald-100"
                    >
                      <CopyIcon className="h-3.5 w-3.5" />
                      Copy draft
                    </button>
                  </div>
                )}
              </form>
            </div>
          </BorderGlow>
        </Reveal>
      </div>
    </section>
  );
}

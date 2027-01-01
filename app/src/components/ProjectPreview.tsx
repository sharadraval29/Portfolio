import type { ProjectItem } from '../data/portfolio';

export function ProjectPreview({ type, accent }: { type: ProjectItem['previewType']; accent: string }) {
  return (
    <div
      className="relative h-40 w-full overflow-hidden rounded-xl border border-white/10 bg-[#060b14]"
      aria-hidden="true"
    >
      <div
        className="pointer-events-none absolute -top-10 right-0 h-32 w-44 rounded-full opacity-25 blur-2xl transition-opacity duration-300 group-hover:opacity-45"
        style={{ backgroundColor: accent }}
      />
      {type === 'servicebook' && (
        <div className="flex h-full flex-col justify-between p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-sky-400/80" />
              <span className="font-mono text-[10px] tracking-wider text-slate-400">SKILLSLOT / ANALYTICS</span>
            </div>
            <span className="rounded border border-sky-400/30 bg-sky-400/10 px-1.5 py-0.5 font-mono text-[9px] text-sky-300">
              RBAC
            </span>
          </div>
          <div className="grid grid-cols-12 items-end gap-2 pt-2">
            <div className="col-span-5 space-y-1.5">
              <div className="flex items-center justify-between rounded-md border border-white/10 bg-white/[0.03] px-2 py-1">
                <span className="h-1.5 w-10 rounded-full bg-slate-500/70" />
                <span className="h-1.5 w-4 rounded-full bg-sky-400/80" />
              </div>
              <div className="flex items-center justify-between rounded-md border border-sky-400/30 bg-sky-400/10 px-2 py-1">
                <span className="h-1.5 w-12 rounded-full bg-slate-200/80" />
                <span className="h-1.5 w-3 rounded-full bg-emerald-400" />
              </div>
              <div className="flex items-center justify-between rounded-md border border-white/10 bg-white/[0.03] px-2 py-1">
                <span className="h-1.5 w-9 rounded-full bg-slate-500/70" />
                <span className="h-1.5 w-5 rounded-full bg-slate-400/50" />
              </div>
            </div>
            <div className="col-span-7 flex h-20 items-end justify-between gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] p-2.5">
              {[38, 56, 44, 72, 62, 88, 76].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm transition-transform duration-500 group-hover:scale-y-105"
                  style={{
                    height: `${h}%`,
                    transformOrigin: 'bottom',
                    background:
                      i === 5
                        ? 'linear-gradient(180deg, #38bdf8, rgba(56,189,248,0.22))'
                        : 'linear-gradient(180deg, rgba(148,163,184,0.45), rgba(148,163,184,0.08))',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {type === 'beauty' && (
        <div className="flex h-full flex-col justify-between p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-mono text-[10px] tracking-wider text-slate-400">BOOKINGS &amp; SALON CMS</span>
            <span className="shrink-0 rounded border border-emerald-400/30 bg-emerald-400/10 px-1.5 py-0.5 font-mono text-[9px] text-emerald-300">
              API V1
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2.5 pt-2">
            {[
              { code: 'SLOT', active: true },
              { code: 'CART', active: false },
              { code: 'JWT', active: false },
            ].map((tenant) => (
              <div
                key={tenant.code}
                className={`rounded-lg border p-2.5 transition-all duration-300 ${
                  tenant.active
                    ? 'border-emerald-400/40 bg-emerald-400/[0.08] group-hover:-translate-y-0.5'
                    : 'border-white/10 bg-white/[0.03] group-hover:border-white/20'
                }`}
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-[9px] text-slate-300">{tenant.code}</span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      tenant.active ? 'bg-emerald-400' : 'bg-slate-600'
                    }`}
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="h-1.5 w-full rounded-full bg-white/15" />
                  <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
                  <div
                    className="mt-2 h-6 rounded border border-white/10"
                    style={{
                      background: tenant.active ? 'rgba(52,211,153,0.14)' : 'rgba(255,255,255,0.02)',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {type === 'govexam' && (
        <div className="flex h-full flex-col justify-between p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-mono text-[10px] tracking-wider text-slate-400">MOCK TESTS / TRENDS</span>
            <span className="shrink-0 rounded border border-violet-400/30 bg-violet-400/10 px-1.5 py-0.5 font-mono text-[9px] text-violet-200">
              SSC · UPSC
            </span>
          </div>
          <div className="space-y-2 pt-2">
            <div className="flex items-center gap-2 rounded-lg border border-violet-400/30 bg-violet-500/10 p-2">
              <div className="h-7 w-7 shrink-0 rounded-md bg-violet-400/20" />
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="h-1.5 w-3/4 rounded-full bg-violet-200/70" />
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-violet-400 to-sky-400" />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['SSC', 'BANK', 'PSC'].map((exam, i) => (
                <div
                  key={exam}
                  className={`rounded-md border px-2 py-1.5 text-center font-mono text-[9px] ${
                    i === 0
                      ? 'border-violet-400/35 bg-violet-400/15 text-violet-100'
                      : 'border-white/10 bg-white/[0.03] text-slate-400'
                  }`}
                >
                  {exam}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {type === 'patient' && (
        <div className="flex h-full flex-col justify-between p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-wider text-slate-400">SCHEDULE / CONFLICT GUARD</span>
            <span className="rounded border border-blue-400/30 bg-blue-400/10 px-1.5 py-0.5 font-mono text-[9px] text-blue-300">
              SAFE
            </span>
          </div>
          <div className="grid grid-cols-5 gap-1.5 pt-2">
            {['09', '10', '11', '12', '14'].map((hr, i) => (
              <div key={hr} className="space-y-1.5">
                <div className="text-center font-mono text-[9px] text-slate-500">{hr}:00</div>
                <div
                  className={`h-7 rounded-md border ${
                    i === 1 || i === 3
                      ? 'border-blue-400/40 bg-blue-500/20'
                      : i === 2
                        ? 'border-emerald-400/35 bg-emerald-500/15'
                        : 'border-white/10 bg-white/[0.03]'
                  }`}
                />
                <div
                  className={`h-7 rounded-md border ${
                    i === 0 || i === 4
                      ? 'border-blue-400/30 bg-blue-500/15'
                      : i === 2
                        ? 'border-dashed border-amber-400/35 bg-amber-400/5'
                        : 'border-white/10 bg-white/[0.02]'
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {type === 'event' && (
        <div className="flex h-full flex-col justify-between p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-wider text-slate-400">ROLE VIEWS / REGISTRATIONS</span>
            <div className="flex gap-1">
              {['Admin', 'Host', 'Guest'].map((r, i) => (
                <span
                  key={r}
                  className={`rounded px-1.5 py-0.5 font-mono text-[8px] ${
                    i === 1
                      ? 'border border-teal-400/40 bg-teal-400/15 text-teal-200'
                      : 'border border-white/10 bg-white/[0.03] text-slate-400'
                  }`}
                >
                  {r}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-2 pt-2">
            {[
              { w: 'w-28', status: 'Confirmed', cls: 'bg-teal-400/20 text-teal-200 border-teal-400/30' },
              { w: 'w-36', status: 'Booked', cls: 'bg-blue-400/15 text-blue-200 border-blue-400/30' },
              { w: 'w-24', status: 'Synced', cls: 'bg-white/5 text-slate-300 border-white/15' },
            ].map((row, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5"
              >
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-teal-400/75" />
                  <span className={`h-1.5 rounded-full bg-slate-300/60 ${row.w}`} />
                </div>
                <span className={`rounded border px-1.5 py-0.5 font-mono text-[8px] ${row.cls}`}>
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {type === 'college' && (
        <div className="flex h-full flex-col justify-between p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-wider text-slate-400">NORMALIZED SCHEMA</span>
            <span className="rounded border border-blue-300/30 bg-blue-300/10 px-1.5 py-0.5 font-mono text-[9px] text-blue-200">
              3NF
            </span>
          </div>
          <div className="relative flex h-24 items-center justify-between gap-2">
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 320 96"
              fill="none"
            >
              <path d="M98 48 H126 V26 H158" stroke="rgba(147,197,253,0.45)" strokeWidth="1.5" />
              <path d="M98 48 H126 V70 H158" stroke="rgba(52,211,153,0.45)" strokeWidth="1.5" />
            </svg>
            <div className="relative z-10 w-[30%] rounded-lg border border-blue-300/40 bg-blue-500/10 p-2">
              <div className="font-mono text-[8px] text-blue-200">students</div>
              <div className="mt-1.5 space-y-1">
                <div className="h-1 w-full rounded bg-blue-200/45" />
                <div className="h-1 w-4/5 rounded bg-white/20" />
                <div className="h-1 w-3/5 rounded bg-white/15" />
              </div>
            </div>
            <div className="relative z-10 flex w-[48%] flex-col gap-2">
              <div className="rounded-lg border border-white/15 bg-white/[0.04] p-2">
                <div className="font-mono text-[8px] text-slate-300">attendance</div>
                <div className="mt-1 h-1 w-3/4 rounded bg-blue-300/35" />
              </div>
              <div className="rounded-lg border border-emerald-400/30 bg-emerald-400/[0.07] p-2">
                <div className="font-mono text-[8px] text-emerald-200">results</div>
                <div className="mt-1 h-1 w-2/3 rounded bg-emerald-300/45" />
              </div>
            </div>
          </div>
        </div>
      )}

      {type === 'whatsapp' && (
        <div className="flex h-full items-end justify-center gap-4 px-4 pt-3">
          <div className="flex h-full w-40 flex-col rounded-t-xl border-x border-t border-white/15 bg-[#0a1220] p-2.5">
            <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5">
              <span className="font-mono text-[8px] text-emerald-300">FLUTTER UI</span>
              <span className="h-1.5 w-6 rounded-full bg-white/15" />
            </div>
            <div className="space-y-1.5">
              <div className="w-4/5 rounded-lg rounded-tl-sm bg-white/10 px-2 py-1">
                <div className="h-1 w-full rounded bg-slate-300/60" />
              </div>
              <div className="ml-auto w-3/4 rounded-lg rounded-tr-sm bg-emerald-500/25 px-2 py-1">
                <div className="h-1 w-full rounded bg-emerald-200/75" />
              </div>
              <div className="w-3/5 rounded-lg rounded-tl-sm bg-white/10 px-2 py-1">
                <div className="h-1 w-full rounded bg-slate-300/50" />
              </div>
            </div>
          </div>
          <div className="mb-3 space-y-1.5 pb-1">
            <div className="h-2 w-12 rounded-full bg-emerald-400/45" />
            <div className="h-1.5 w-16 rounded-full bg-white/15" />
            <div className="h-1.5 w-10 rounded-full bg-white/10" />
          </div>
        </div>
      )}
    </div>
  );
}

'use client';

import { authorityLogos } from './site-data';

const looped = [...authorityLogos, ...authorityLogos];

export function AuthorityTicker() {
  return (
    <section className="bg-slate-100 py-12">
      <div className="section-container overflow-hidden">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-industrial">Respaldo de autoridad</p>
        <div className="relative overflow-hidden">
          <div className="ticker-track flex w-max gap-4">
            {looped.map((name, idx) => (
              <div
                key={`${name}-${idx}`}
                className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-navy"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

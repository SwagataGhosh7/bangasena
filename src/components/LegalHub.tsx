import React, { useState } from 'react';
import { Scale, Database, PackageCheck, FileWarning, Mail } from 'lucide-react';

const sections = [
  ['About', 'Banga Sena is an independent election-simulation, civic-education and geospatial-analytics project created as an original interface.'],
  ['Disclaimer', 'Banga Sena is not affiliated with, endorsed by or operated by the Election Commission of India, the Government of India, the Government of West Bengal or any political party. Simulated results and appointments are hypothetical.'],
  ['Privacy', 'Authentication data is handled by Firebase. Do not publish private voter information or sensitive personal records through this application.'],
  ['Terms', 'Use the platform for lawful civic education and fictional scenario modelling. Historical election statistics should be cross-checked against their published sources.'],
] as const;

export const LegalHub: React.FC = () => {
  const [active, setActive] = useState('About');
  return (
    <div className="grid gap-6 pb-12 lg:grid-cols-[220px_1fr]">
      <aside className="rounded-2xl border border-slate-200 bg-white p-3">
        {[...sections.map(([title]) => title), 'Data Sources', 'Open-Source Licences', 'Copyright & Attribution', 'Report a Concern'].map(title => (
          <button key={title} onClick={() => setActive(title)} className={`mb-1 w-full rounded-xl px-3 py-2 text-left text-sm font-bold ${active === title ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50'}`}>{title}</button>
        ))}
      </aside>
      <section className="min-h-96 rounded-2xl border border-slate-200 bg-white p-6">
        {sections.find(([title]) => title === active) ? (
          <div><Scale className="h-8 w-8 text-slate-700" /><h1 className="mt-4 text-2xl font-black">{active}</h1><p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{sections.find(([title]) => title === active)?.[1]}</p></div>
        ) : active === 'Data Sources' ? (
          <div><Database className="h-8 w-8 text-slate-700" /><h1 className="mt-4 text-2xl font-black">Data Sources</h1><p className="mt-3 text-sm text-slate-600">Published source metadata and licence verification records are maintained in <code>DATA_SOURCES.md</code>. Unlicensed data must not be imported.</p></div>
        ) : active === 'Open-Source Licences' ? (
          <div><PackageCheck className="h-8 w-8 text-slate-700" /><h1 className="mt-4 text-2xl font-black">Open-Source Licences</h1><p className="mt-3 text-sm text-slate-600">Third-party dependencies and notices are maintained in <code>THIRD_PARTY_NOTICES.md</code>. Licence files distributed with packages remain authoritative.</p></div>
        ) : active === 'Copyright & Attribution' ? (
          <div><FileWarning className="h-8 w-8 text-slate-700" /><h1 className="mt-4 text-2xl font-black">Copyright & Attribution</h1><p className="mt-3 text-sm text-slate-600">The project does not claim ownership of third-party names, trademarks or historical facts. Text and visual assets must be licensed or original.</p></div>
        ) : (
          <div><Mail className="h-8 w-8 text-slate-700" /><h1 className="mt-4 text-2xl font-black">Report a Copyright Concern</h1><p className="mt-3 text-sm text-slate-600">Rights holders may submit a takedown or attribution report using the project repository&apos;s maintainers contact listed in <code>COPYRIGHT_AUDIT.md</code>. Include the asset URL, ownership details and requested resolution.</p></div>
        )}
      </section>
    </div>
  );
};

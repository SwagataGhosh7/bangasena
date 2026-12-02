import React, { useState } from 'react';
import { Landmark, Crown, Users, Vote, Calculator } from 'lucide-react';

const portfolios = ['Chief Minister', 'Finance', 'Home', 'Education', 'Health', 'Industry', 'Urban Affairs'];

export const GovernmentStudio: React.FC = () => {
  const [nominee, setNominee] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [seats, setSeats] = useState(148);

  const togglePortfolio = (portfolio: string) => {
    setSelected(current => current.includes(portfolio) ? current.filter(item => item !== portfolio) : [...current, portfolio]);
  };

  return (
    <div className="space-y-6 pb-12">
      <header className="rounded-2xl border border-violet-200 bg-white p-6">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-100 text-violet-700"><Landmark /></span>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-violet-600">Fictional Formation Lab</p>
            <h1 className="text-2xl font-black text-slate-900">Government & Chamber Studio</h1>
          </div>
        </div>
      </header>
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="flex items-center gap-2 font-black"><Crown className="h-5 w-5 text-violet-600" />Nominee</h2>
          <input value={nominee} onChange={e => setNominee(e.target.value)} placeholder="Enter fictional nominee name" className="mt-4 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          <label className="mt-5 block text-xs font-bold text-slate-600">Simulated seats
            <input type="range" min="1" max="294" value={seats} onChange={e => setSeats(Number(e.target.value))} className="mt-2 w-full accent-violet-600" />
          </label>
          <p className="mt-2 text-3xl font-black">{seats} <span className="text-xs text-slate-500">of 294 seats</span></p>
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <h2 className="flex items-center gap-2 font-black"><Users className="h-5 w-5 text-violet-600" />Cabinet portfolios</h2>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {portfolios.map(portfolio => (
              <button key={portfolio} onClick={() => togglePortfolio(portfolio)} className={`rounded-xl border px-4 py-3 text-left text-sm font-bold ${selected.includes(portfolio) ? 'border-violet-500 bg-violet-50 text-violet-800' : 'border-slate-200 text-slate-700'}`}>
                {portfolio}
              </button>
            ))}
          </div>
        </section>
      </div>
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4"><Vote className="h-5 w-5 text-violet-600" /><p className="mt-2 text-xs text-slate-500">Majority scenario</p><p className="font-black">{seats >= 148 ? 'Hypothetically formed' : 'Hypothetically short'}</p></div>
        <div className="rounded-xl border border-slate-200 bg-white p-4"><Calculator className="h-5 w-5 text-violet-600" /><p className="mt-2 text-xs text-slate-500">Nominee</p><p className="font-black">{nominee || 'Not selected'}</p></div>
        <div className="rounded-xl border border-slate-200 bg-white p-4"><Users className="h-5 w-5 text-violet-600" /><p className="mt-2 text-xs text-slate-500">Portfolios</p><p className="font-black">{selected.length}</p></div>
      </section>
    </div>
  );
};

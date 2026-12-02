import React, { useEffect, useState } from 'react';
import { Radio, Volume2, VolumeX, Zap } from 'lucide-react';

export const NewsStudio: React.FC = () => {
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(45);

  useEffect(() => {
    document.title = 'Banga Sena - Fictional News Studio';
  }, []);

  const announcements = [
    'FICTIONAL: Simulation counting desk opens',
    'FICTIONAL: User-selected scenario changes the projected chamber',
    'FICTIONAL: No claim is made about real voter behaviour',
  ];

  return (
    <div className="space-y-6 pb-12">
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 text-white shadow-xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-400 text-slate-950"><Radio /></span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">Fictional Civic Desk</p>
              <h1 className="text-xl font-black">Banga Sena Simulation Broadcast</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setMuted(!muted)} className="rounded-lg border border-white/15 p-2" aria-label={muted ? 'Unmute' : 'Mute'}>
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <input aria-label="Volume" type="range" min="0" max="100" value={volume} onChange={e => setVolume(Number(e.target.value))} className="w-20 accent-cyan-400" />
          </div>
        </div>
        <div className="relative min-h-72 bg-[radial-gradient(circle_at_70%_30%,rgba(34,211,238,.18),transparent_30%),linear-gradient(135deg,#0f172a,#111827)] p-6">
          <div className="absolute right-6 top-6 grid h-44 w-44 place-items-center rounded-full border border-cyan-300/20">
            <Zap className="h-14 w-14 text-cyan-300" />
          </div>
          <p className="text-sm text-cyan-200">SIMULATION BULLETIN</p>
          <h2 className="mt-3 max-w-xl text-3xl font-black">Tonight&apos;s chamber scenario is hypothetical.</h2>
          <p className="mt-3 max-w-lg text-sm text-slate-300">Every announcement on this original desk is generated only as a clearly labelled fictional demonstration.</p>
        </div>
        <div className="overflow-hidden bg-cyan-400 px-3 py-2 text-sm font-black text-slate-950">
          <div className="animate-pulse">{announcements.join('   /   ')}</div>
        </div>
      </section>
    </div>
  );
};

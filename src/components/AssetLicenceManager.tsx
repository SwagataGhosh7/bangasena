import React, { useMemo } from 'react';
import { ShieldCheck, TriangleAlert, Database, PackageCheck, RefreshCw } from 'lucide-react';

const assets = [
  { name: 'Banga Sena original SVG emblem', type: 'Asset', status: 'Verified', attribution: 'Original project artwork' },
  { name: 'Lucide icon library', type: 'Dependency', status: 'Verified', attribution: 'ISC licence notice required' },
  { name: 'Noto Sans Bengali / Inter', type: 'Font', status: 'Unverified', attribution: 'Not bundled; verify before public use' },
  { name: 'District SVG map paths', type: 'Geodata', status: 'Unverified', attribution: 'Source and boundary licence require review' },
];

export const AssetLicenceManager: React.FC = () => {
  const verified = useMemo(() => assets.filter(asset => asset.status === 'Verified').length, []);
  const unverified = assets.length - verified;
  return (
    <div className="space-y-6 pb-12">
      <header className="rounded-2xl border border-slate-200 bg-white p-6">
        <p className="text-xs font-bold uppercase tracking-widest text-red-600">Administrator-only</p>
        <h1 className="text-2xl font-black">Licence &amp; Asset Manager</h1>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Metric icon={<Database />} label="External assets" value={assets.length} />
        <Metric icon={<ShieldCheck />} label="Verified" value={verified} />
        <Metric icon={<TriangleAlert />} label="Unverified" value={unverified} />
        <Metric icon={<PackageCheck />} label="Required attributions" value={assets.filter(a => a.attribution).length} />
      </div>
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="p-4">Asset</th><th>Type</th><th>Status</th><th>Attribution</th><th>Publication</th></tr></thead>
          <tbody>{assets.map(asset => (
            <tr key={asset.name} className="border-b last:border-0">
              <td className="p-4 font-bold">{asset.name}</td><td>{asset.type}</td>
              <td><span className={`rounded-full px-2 py-1 text-xs font-bold ${asset.status === 'Verified' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{asset.status}</span></td>
              <td className="p-4 text-slate-600">{asset.attribution}</td>
              <td><span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500"><RefreshCw className="h-3 w-3" /> Review required</span></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
};

const Metric: React.FC<{icon: React.ReactNode; label: string; value: number}> = ({ icon, label, value }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-4"><span className="text-slate-500 [&>svg]:h-5 [&>svg]:w-5">{icon}</span><p className="mt-3 text-xs font-bold text-slate-500">{label}</p><p className="text-2xl font-black">{value}</p></div>
);

import React, { useState, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  ELECTION_SUMMARY, 
  WEST_BENGAL_DISTRICTS, 
  calculateSeatProjection 
} from '../data/westBengalData';
import { WestBengalMap } from './WestBengalMap';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { 
  Sliders, 
  TrendingUp, 
  Users, 
  Award, 
  RotateCcw, 
  ChevronRight, 
  Zap, 
  ShieldAlert,
  Layers,
  MapPin
} from 'lucide-react';
import { RegionType } from '../types';

interface ElectoralDashboardProps {
  onSelectDistrict?: (districtName: string) => void;
  onExploreSeats?: () => void;
}

export const ElectoralDashboard: React.FC<ElectoralDashboardProps> = ({ 
  onSelectDistrict,
  onExploreSeats 
}) => {
  const { t, isBengali } = useLanguage();

  // Swing Simulation Parameters
  const [swingPercent, setSwingPercent] = useState<number>(3.5); // Default +3.5% swing to Banga Sena
  const [turnoutShift, setTurnoutShift] = useState<number>(1.2);
  const [urbanMomentum, setUrbanMomentum] = useState<number>(2.0);
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [hoveredDistrict, setHoveredDistrict] = useState<string | null>(null);

  // Dynamic 2026 Projection calculation
  const projection2026 = useMemo(() => {
    return calculateSeatProjection(swingPercent, turnoutShift, urbanMomentum);
  }, [swingPercent, turnoutShift, urbanMomentum]);

  const bangaSenaProjection = projection2026.find(p => p.isOwn);

  const resetSliders = () => {
    setSwingPercent(0);
    setTurnoutShift(0);
    setUrbanMomentum(0);
  };

  // Comparative trend chart data (2021 vs 2024 leads vs 2026 projected)
  const comparisonData = [
    {
      party: isBengali ? 'বঙ্গ সেনা' : 'Banga Sena',
      '2021 Actual': 0,
      '2024 Leads': 0,
      '2026 Forecast': bangaSenaProjection?.seats || 35,
    },
    {
      party: isBengali ? 'তৃণমূল (AITC)' : 'TMC (AITC)',
      '2021 Actual': 213,
      '2024 Leads': 192,
      '2026 Forecast': projection2026.find(p => p.party.includes('Trinamool'))?.seats || 160,
    },
    {
      party: isBengali ? 'বিজেপি (BJP)' : 'BJP',
      '2021 Actual': 77,
      '2024 Leads': 90,
      '2026 Forecast': projection2026.find(p => p.party.includes('Bharatiya'))?.seats || 78,
    },
    {
      party: isBengali ? 'বাম-কংগ্রেস' : 'Left-Cong',
      '2021 Actual': 2,
      '2024 Leads': 12,
      '2026 Forecast': projection2026.find(p => p.party.includes('Left'))?.seats || 11,
    }
  ];

  // District distribution by region
  const regionBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    WEST_BENGAL_DISTRICTS.forEach(d => {
      counts[d.region] = (counts[d.region] || 0) + d.seats;
    });
    return Object.entries(counts).map(([name, seats]) => ({ name, seats }));
  }, []);

  return (
    <div className="space-y-6 pb-12">
      
      {/* Hero Analytics Header */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-2">
                <Zap className="w-3.5 h-3.5" />
                <span>{isBengali ? '২০২৬ রাজ্য নির্বাচন রণকৌশল ড্যাশবোর্ড' : '2026 State Election Strategy Intelligence'}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                {t('dashboardTitle')}
              </h2>
              <p className="text-slate-400 text-sm mt-1 max-w-3xl">
                {t('dashboardSubtitle')}
              </p>
            </div>

            {onExploreSeats && (
              <button
                onClick={onExploreSeats}
                className="self-start md:self-auto flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-sm transition-all shadow-lg shadow-amber-500/20 shrink-0"
              >
                <span>{t('navSeats')}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
            <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-4">
              <span className="text-slate-400 text-xs font-medium block">{t('totalSeats')}</span>
              <span className="text-2xl font-black text-white mt-1 block">294</span>
              <span className="text-[11px] text-amber-400 font-semibold">{t('majorityMark')}</span>
            </div>

            <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-4">
              <span className="text-slate-400 text-xs font-medium block">{t('parliamentarySeats')}</span>
              <span className="text-2xl font-black text-white mt-1 block">42</span>
              <span className="text-[11px] text-emerald-400 font-semibold">
                {isBengali ? '২৯৪ বিধানসভা সেগমেন্ট' : '294 Assembly Segments'}
              </span>
            </div>

            <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-4">
              <span className="text-slate-400 text-xs font-medium block">{t('districts')}</span>
              <span className="text-2xl font-black text-white mt-1 block">23</span>
              <span className="text-[11px] text-blue-400 font-semibold">
                {isBengali ? 'উঃ বঙ্গ থেকে সুন্দরবন' : 'North Bengal to Sundarbans'}
              </span>
            </div>

            <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-4">
              <span className="text-slate-400 text-xs font-medium block">{t('registeredVoters')}</span>
              <span className="text-2xl font-black text-white mt-1 block">7.58 Cr+</span>
              <span className="text-[11px] text-amber-400 font-semibold">
                {isBengali ? '৮১.৬% গড় ভোটদান' : '81.6% Avg Historical Turnout'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic 2026 Trend & Swing Forecasting Engine */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <Sliders className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white">
                {t('forecast2026Title')}
              </h3>
            </div>
            <p className="text-slate-400 text-xs mt-1">
              {t('swingTooltip')}
            </p>
          </div>

          <button
            onClick={resetSliders}
            className="flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-semibold px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 transition-colors w-fit"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t('resetSimulation')}</span>
          </button>
        </div>

        {/* Sliders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {/* Swing % Slider */}
          <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4">
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-200">{t('swingLabel')}</label>
              <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                swingPercent >= 0 ? 'bg-amber-500/20 text-amber-300' : 'bg-red-500/20 text-red-300'
              }`}>
                {swingPercent > 0 ? `+${swingPercent}%` : `${swingPercent}%`}
              </span>
            </div>
            <input
              type="range"
              min="-3"
              max="12"
              step="0.5"
              value={swingPercent}
              onChange={(e) => setSwingPercent(parseFloat(e.target.value))}
              className="w-full accent-amber-500 h-2 bg-slate-700 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
              <span>-3% (Conservative)</span>
              <span>+4% (Target)</span>
              <span>+12% (Wave)</span>
            </div>
          </div>

          {/* Turnout Shift Slider */}
          <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4">
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-200">{t('turnoutModifier')}</label>
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300">
                {turnoutShift > 0 ? `+${turnoutShift}%` : `${turnoutShift}%`}
              </span>
            </div>
            <input
              type="range"
              min="-4"
              max="6"
              step="0.5"
              value={turnoutShift}
              onChange={(e) => setTurnoutShift(parseFloat(e.target.value))}
              className="w-full accent-blue-500 h-2 bg-slate-700 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
              <span>-4% (Low)</span>
              <span>0% (Avg)</span>
              <span>+6% (High Surge)</span>
            </div>
          </div>

          {/* Urban Momentum Slider */}
          <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4">
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-200">{t('urbanShift')}</label>
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                +{urbanMomentum}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="8"
              step="0.5"
              value={urbanMomentum}
              onChange={(e) => setUrbanMomentum(parseFloat(e.target.value))}
              className="w-full accent-emerald-500 h-2 bg-slate-700 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
              <span>0% (Status Quo)</span>
              <span>+4% (Educated Youth)</span>
              <span>+8% (Metropolitan Shift)</span>
            </div>
          </div>
        </div>

        {/* Projected Seat Gauge Cards */}
        <div className="mt-6 pt-6 border-t border-slate-800">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            {t('projectedSeats')}
          </h4>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {projection2026.map((item) => (
              <div
                key={item.party}
                className={`rounded-xl p-3.5 border transition-all ${
                  item.isOwn
                    ? 'bg-amber-500/15 border-amber-500 shadow-md shadow-amber-500/10'
                    : 'bg-slate-800/60 border-slate-700/80'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold truncate text-slate-200" title={item.party}>
                    {item.isOwn ? (isBengali ? 'বঙ্গ সেনা' : 'Banga Sena') : item.party.split('(')[0]}
                  </span>
                  {item.isOwn && (
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                  )}
                </div>
                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className={`text-2xl font-black ${item.isOwn ? 'text-amber-400' : 'text-white'}`}>
                    {item.seats}
                  </span>
                  <span className="text-[11px] text-slate-400">{t('seatsCount')}</span>
                </div>
                <div className="text-[11px] text-slate-400 mt-1 flex justify-between font-mono">
                  <span>{t('voteshare')}:</span>
                  <span className="font-semibold text-slate-300">{item.voteshare}%</span>
                </div>
              </div>
            ))}
          </div>

          {/* Majority Threshold Bar */}
          <div className="mt-4 bg-slate-800 rounded-full h-3.5 w-full flex overflow-hidden border border-slate-700 relative">
            <div 
              style={{ width: `${(projection2026[0].seats / 294) * 100}%`, backgroundColor: '#D97706' }} 
              title={`Banga Sena: ${projection2026[0].seats}`} 
            />
            <div 
              style={{ width: `${(projection2026[1].seats / 294) * 100}%`, backgroundColor: '#10B981' }} 
              title={`AITC: ${projection2026[1].seats}`} 
            />
            <div 
              style={{ width: `${(projection2026[2].seats / 294) * 100}%`, backgroundColor: '#F97316' }} 
              title={`BJP: ${projection2026[2].seats}`} 
            />
            <div 
              style={{ width: `${(projection2026[3].seats / 294) * 100}%`, backgroundColor: '#EF4444' }} 
              title={`Left-Cong: ${projection2026[3].seats}`} 
            />
            {/* Absolute threshold marker at 148 seats (50.3%) */}
            <div 
              className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg z-10"
              style={{ left: '50.3%' }}
              title="148 Seats Majority Threshold"
            ></div>
          </div>
          <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1">
            <span>0</span>
            <span className="font-bold text-white bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">
              148 Majority
            </span>
            <span>294 Total</span>
          </div>
        </div>
      </div>

      {/* Comparison Grid: 2021 Assembly vs 2024 Lok Sabha Leads vs 2026 Forecast */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Comparative Trends Bar Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-amber-400" />
                <span>{isBengali ? 'নির্বাচনী ফলাফল ও সম্ভাব্য আসন তুলনা' : 'Election Results & Seat Trajectory'}</span>
              </h3>
              <p className="text-slate-400 text-xs mt-0.5">
                {isBengali ? '২০২১ বিধানসভা, ২০২৪ লোকসভা ও ২০২৬ প্রক্ষেপণ' : '2021 Vidhan Sabha vs 2024 Lok Sabha vs 2026 Projection'}
              </p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="party" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }} 
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="2021 Actual" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="2024 Leads" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="2026 Forecast" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Regional Assembly Seat Distribution */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-amber-400" />
                <span>{isBengali ? 'আঞ্চলিক আসন বিস্তার (২৯৪ কেন্দ্র)' : 'Regional Seat Distribution (294 Seats)'}</span>
              </h3>
              <p className="text-slate-400 text-xs mt-0.5">
                {isBengali ? 'বাংলার ৬টি প্রধান ভৌগোলিক ও রাজনৈতিক বলয়' : '6 Core Geographical & Electoral Belts of Bengal'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {regionBreakdown.map((r) => (
              <div 
                key={r.name}
                onClick={() => setSelectedRegion(r.name === selectedRegion ? 'All' : r.name)}
                className={`p-3 rounded-xl border cursor-pointer transition-all ${
                  selectedRegion === r.name
                    ? 'bg-amber-500/20 border-amber-500 shadow-md'
                    : 'bg-slate-800/60 border-slate-700/70 hover:bg-slate-800'
                }`}
              >
                <span className="text-xs font-semibold text-slate-300 block">{r.name}</span>
                <span className="text-xl font-black text-amber-400 mt-1 block">{r.seats}</span>
                <span className="text-[10px] text-slate-400">
                  {((r.seats / 294) * 100).toFixed(1)}% of Vidhan Sabha
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 bg-slate-800/50 rounded-xl border border-slate-700/60 text-xs text-slate-300 flex items-center justify-between">
            <span>
              {isBengali ? 'উঃ বঙ্গ ও জঙ্গলমহলে বঙ্গ সেনার শক্তিশালী বুথ বিস্তার রয়েছে' : 'Strongest grassroots cadre penetration in North Bengal & Junglemahal'}
            </span>
            <span className="text-amber-400 font-bold">100% Ready</span>
          </div>
        </div>
      </div>

      {/* Interactive West Bengal 23 Districts SVG Map */}
      <WestBengalMap 
        onSelectDistrict={onSelectDistrict}
      />

      {/* Interactive West Bengal Districts Directory */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-amber-400" />
              <span>{isBengali ? 'পশ্চিমবঙ্গের ২৩টি জেলা ও আসন মানচিত্র' : 'West Bengal 23 Districts & Electoral Grid'}</span>
            </h3>
            <p className="text-slate-400 text-xs mt-0.5">
              {isBengali ? 'যেকোনো জেলায় ক্লিক করে কেন্দ্রের বিস্তারিত ও ক্যাডার তথ্য দেখুন' : 'Click any district to filter seats and view local cadre intel'}
            </p>
          </div>

          {/* Region quick filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {['All', 'North Bengal', 'Delta & Central', 'Greater Kolkata', 'Sundarbans', 'Rarh', 'Western Heights'].map((reg) => (
              <button
                key={reg}
                onClick={() => setSelectedRegion(reg)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedRegion === reg
                    ? 'bg-amber-500 text-slate-950 shadow'
                    : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {reg}
              </button>
            ))}
          </div>
        </div>

        {/* Districts Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {WEST_BENGAL_DISTRICTS
            .filter(d => selectedRegion === 'All' || d.region === selectedRegion)
            .map((dist) => (
              <div
                key={dist.id}
                onClick={() => onSelectDistrict && onSelectDistrict(dist.name)}
                onMouseEnter={() => setHoveredDistrict(dist.name)}
                onMouseLeave={() => setHoveredDistrict(null)}
                className="bg-slate-800/60 hover:bg-slate-800 border border-slate-700/80 hover:border-amber-500/60 rounded-xl p-3 cursor-pointer transition-all hover:scale-[1.02] group"
              >
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-mono text-amber-400/90 uppercase">
                    {dist.region.split(' ')[0]}
                  </span>
                  <span className="text-xs bg-slate-900 px-1.5 py-0.5 rounded text-slate-300 font-bold">
                    {dist.seats} {isBengali ? 'আসন' : 'Seats'}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-white mt-1 group-hover:text-amber-400 transition-colors">
                  {isBengali ? dist.nameBn : dist.name}
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {isBengali ? dist.name : dist.nameBn}
                </p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

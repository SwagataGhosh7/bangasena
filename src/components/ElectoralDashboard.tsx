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
      <div className="bg-white border border-orange-100/90 rounded-2xl p-6 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold mb-2">
                <Zap className="w-3.5 h-3.5 text-orange-600" />
                <span>{isBengali ? '২০২৬ কল্পিত নির্বাচন সিমুলেশন ড্যাশবোর্ড' : '2026 Fictional Election Simulation Dashboard'}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {t('dashboardTitle')}
              </h2>
              <p className="text-slate-600 text-sm mt-1 max-w-3xl font-medium">
                {t('dashboardSubtitle')}
              </p>
            </div>

            {onExploreSeats && (
              <button
                onClick={onExploreSeats}
                className="self-start md:self-auto flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-4 py-2.5 rounded-xl text-sm transition-all shadow-md shadow-orange-500/25 shrink-0"
              >
                <span>{t('navSeats')}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
            <div className="bg-orange-50/50 border border-orange-100/80 rounded-xl p-4 shadow-2xs">
              <span className="text-slate-500 text-xs font-semibold block">{t('totalSeats')}</span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">294</span>
              <span className="text-[11px] text-orange-600 font-bold">{t('majorityMark')}</span>
            </div>

            <div className="bg-orange-50/50 border border-orange-100/80 rounded-xl p-4 shadow-2xs">
              <span className="text-slate-500 text-xs font-semibold block">{t('parliamentarySeats')}</span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">42</span>
              <span className="text-[11px] text-emerald-600 font-bold">
                {isBengali ? '২৯৪ বিধানসভা সেগমেন্ট' : '294 Assembly Segments'}
              </span>
            </div>

            <div className="bg-orange-50/50 border border-orange-100/80 rounded-xl p-4 shadow-2xs">
              <span className="text-slate-500 text-xs font-semibold block">{t('districts')}</span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">23</span>
              <span className="text-[11px] text-blue-600 font-bold">
                {isBengali ? 'উঃ বঙ্গ থেকে সুন্দরবন' : 'North Bengal to Sundarbans'}
              </span>
            </div>

            <div className="bg-orange-50/50 border border-orange-100/80 rounded-xl p-4 shadow-2xs">
              <span className="text-slate-500 text-xs font-semibold block">{t('registeredVoters')}</span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">7.58 Cr+</span>
              <span className="text-[11px] text-orange-600 font-bold">
                {isBengali ? '৮১.৬% গড় ভোটদান' : '81.6% Avg Historical Turnout'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic 2026 Trend & Swing Forecasting Engine */}
      <div className="bg-white border border-orange-200/80 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-orange-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <Sliders className="w-5 h-5 text-orange-600" />
              <h3 className="text-lg font-bold text-slate-900">
                {t('forecast2026Title')}
              </h3>
            </div>
            <p className="text-slate-500 text-xs mt-1 font-medium">
              {t('swingTooltip')}
            </p>
          </div>

          <button
            onClick={resetSliders}
            className="flex items-center gap-1.5 text-xs text-orange-600 hover:text-orange-700 font-bold px-3 py-1.5 rounded-lg bg-orange-50 border border-orange-200 transition-colors w-fit"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t('resetSimulation')}</span>
          </button>
        </div>

        {/* Sliders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {/* Swing % Slider */}
          <div className="bg-orange-50/40 border border-orange-100 rounded-xl p-4">
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-800">{t('swingLabel')}</label>
              <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                swingPercent >= 0 ? 'bg-orange-100 text-orange-800' : 'bg-red-100 text-red-800'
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
              className="w-full accent-orange-500 h-2 bg-orange-100 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
              <span>-3% (Conservative)</span>
              <span>+4% (Target)</span>
              <span>+12% (Wave)</span>
            </div>
          </div>

          {/* Turnout Shift Slider */}
          <div className="bg-orange-50/40 border border-orange-100 rounded-xl p-4">
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-800">{t('turnoutModifier')}</label>
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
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
              className="w-full accent-blue-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
              <span>-4% (Low)</span>
              <span>0% (Avg)</span>
              <span>+6% (High Surge)</span>
            </div>
          </div>

          {/* Urban Momentum Slider */}
          <div className="bg-orange-50/40 border border-orange-100 rounded-xl p-4">
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-800">{t('urbanShift')}</label>
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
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
              className="w-full accent-emerald-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
              <span>0% (Status Quo)</span>
              <span>+4% (Educated Youth)</span>
              <span>+8% (Metropolitan Shift)</span>
            </div>
          </div>
        </div>

        {/* Projected Seat Gauge Cards */}
        <div className="mt-6 pt-6 border-t border-orange-100">
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
            {t('projectedSeats')}
          </h4>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {projection2026.map((item) => (
              <div
                key={item.party}
                className={`rounded-xl p-3.5 border transition-all ${
                  item.isOwn
                    ? 'bg-gradient-to-br from-orange-500 to-amber-500 text-white border-orange-500 shadow-md shadow-orange-500/20'
                    : 'bg-white border-orange-100 text-slate-800 shadow-2xs'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold truncate ${item.isOwn ? 'text-white' : 'text-slate-800'}`} title={item.party}>
                    {item.isOwn ? (isBengali ? 'বঙ্গ সেনা' : 'Banga Sena') : item.party.split('(')[0]}
                  </span>
                  {item.isOwn && (
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                  )}
                </div>
                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className={`text-2xl font-black ${item.isOwn ? 'text-white' : 'text-slate-900'}`}>
                    {item.seats}
                  </span>
                  <span className={`text-[11px] font-medium ${item.isOwn ? 'text-orange-100' : 'text-slate-500'}`}>
                    {t('seatsCount')}
                  </span>
                </div>
                <div className={`text-[11px] mt-1 flex justify-between font-mono ${item.isOwn ? 'text-orange-100' : 'text-slate-500'}`}>
                  <span>{t('voteshare')}:</span>
                  <span className="font-bold">{item.voteshare}%</span>
                </div>
              </div>
            ))}
          </div>

          {/* Majority Threshold Bar */}
          <div className="mt-4 bg-orange-100 rounded-full h-3.5 w-full flex overflow-hidden border border-orange-200 relative">
            <div 
              style={{ width: `${(projection2026[0].seats / 294) * 100}%`, backgroundColor: '#EA580C' }} 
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
              className="absolute top-0 bottom-0 w-0.5 bg-slate-900 shadow-lg z-10"
              style={{ left: '50.3%' }}
              title="148 Seats Majority Threshold"
            ></div>
          </div>
          <div className="flex justify-between items-center text-[10px] text-slate-500 mt-1">
            <span>0</span>
            <span className="font-bold text-orange-800 bg-orange-50 px-2 py-0.5 rounded border border-orange-200">
              148 Majority Mark
            </span>
            <span>294 Total</span>
          </div>
        </div>
      </div>

      {/* Comparison Grid: 2021 Assembly vs 2024 Lok Sabha Leads vs 2026 Forecast */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Comparative Trends Bar Chart */}
        <div className="bg-white border border-orange-100/90 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-orange-600" />
                <span>{isBengali ? 'নির্বাচনী ফলাফল ও সম্ভাব্য আসন তুলনা' : 'Election Results & Seat Trajectory'}</span>
              </h3>
              <p className="text-slate-500 text-xs mt-0.5 font-medium">
                {isBengali ? '২০২১ বিধানসভা, ২০২৪ লোকসভা ও ২০২৬ প্রক্ষেপণ' : '2021 Vidhan Sabha vs 2024 Lok Sabha vs 2026 Projection'}
              </p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="party" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#fed7aa', borderRadius: '12px', color: '#1e293b', fontSize: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="2021 Actual" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="2024 Leads" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="2026 Forecast" fill="#ea580c" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Regional Assembly Seat Distribution */}
        <div className="bg-white border border-orange-100/90 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Layers className="w-4 h-4 text-orange-600" />
                <span>{isBengali ? 'আঞ্চলিক আসন বিস্তার (২৯৪ কেন্দ্র)' : 'Regional Seat Distribution (294 Seats)'}</span>
              </h3>
              <p className="text-slate-500 text-xs mt-0.5 font-medium">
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
                    ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-500/20'
                    : 'bg-orange-50/40 border-orange-100 hover:bg-orange-50 text-slate-700'
                }`}
              >
                <span className={`text-xs font-semibold block ${selectedRegion === r.name ? 'text-orange-100' : 'text-slate-600'}`}>{r.name}</span>
                <span className={`text-xl font-black mt-1 block ${selectedRegion === r.name ? 'text-white' : 'text-orange-600'}`}>{r.seats}</span>
                <span className={`text-[10px] ${selectedRegion === r.name ? 'text-orange-100' : 'text-slate-500'}`}>
                  {((r.seats / 294) * 100).toFixed(1)}% of Vidhan Sabha
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 bg-orange-50 rounded-xl border border-orange-100 text-xs text-slate-700 flex items-center justify-between">
            <span className="font-medium">
              {isBengali ? 'উঃ বঙ্গ ও জঙ্গলমহলে বঙ্গ সেনার শক্তিশালী বুথ বিস্তার রয়েছে' : 'Strongest grassroots cadre penetration in North Bengal & Junglemahal'}
            </span>
            <span className="text-orange-700 font-bold bg-white px-2 py-0.5 rounded border border-orange-200 shadow-xs">100% Ready</span>
          </div>
        </div>
      </div>

      {/* Interactive West Bengal 23 Districts SVG Map */}
      <WestBengalMap 
        onSelectDistrict={onSelectDistrict}
      />

      {/* Interactive West Bengal Districts Directory */}
      <div className="bg-white border border-orange-100/90 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-orange-600" />
              <span>{isBengali ? 'পশ্চিমবঙ্গের ২৩টি জেলা ও আসন মানচিত্র' : 'West Bengal 23 Districts & Electoral Grid'}</span>
            </h3>
            <p className="text-slate-500 text-xs mt-0.5 font-medium">
              {isBengali ? 'যেকোনো জেলায় ক্লিক করে কেন্দ্রের বিস্তারিত ও ক্যাডার তথ্য দেখুন' : 'Click any district to filter seats and view local cadre intel'}
            </p>
          </div>

          {/* Region quick filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {['All', 'North Bengal', 'Delta & Central', 'Greater Kolkata', 'Sundarbans', 'Rarh', 'Western Heights'].map((reg) => (
              <button
                key={reg}
                onClick={() => setSelectedRegion(reg)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                  selectedRegion === reg
                    ? 'bg-orange-500 text-white shadow-xs'
                    : 'bg-orange-50 text-slate-600 hover:text-orange-600 border border-orange-100'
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
                className="bg-white hover:bg-orange-50/50 border border-orange-100 hover:border-orange-300 rounded-xl p-3 cursor-pointer transition-all hover:scale-[1.02] shadow-2xs group"
              >
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-mono text-orange-600 uppercase font-semibold">
                    {dist.region.split(' ')[0]}
                  </span>
                  <span className="text-xs bg-orange-50 px-1.5 py-0.5 rounded text-orange-800 font-bold border border-orange-100">
                    {dist.seats} {isBengali ? 'আসন' : 'Seats'}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 mt-1 group-hover:text-orange-600 transition-colors">
                  {isBengali ? dist.nameBn : dist.name}
                </h4>
                <p className="text-[11px] text-slate-500 mt-0.5 font-medium">
                  {isBengali ? dist.name : dist.nameBn}
                </p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

import React, { useState, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  SAMPLE_CONSTITUENCIES, 
  WEST_BENGAL_DISTRICTS, 
  LOK_SABHA_CONSTITUENCIES,
  REGIONS_LIST 
} from '../data/westBengalData';
import { Constituency, RegionType } from '../types';
import { WestBengalMap } from './WestBengalMap';
import { 
  Search, 
  Filter, 
  MapPin, 
  CheckCircle2, 
  ChevronRight, 
  AlertTriangle, 
  Phone, 
  Share2, 
  X, 
  BarChart2, 
  Percent, 
  Users,
  ShieldAlert,
  Map as MapIcon,
  Grid,
  Download,
  FileDown,
  Check,
  Loader2,
  TrendingUp,
  Award
} from 'lucide-react';
import { generateConstituencyPDF } from '../utils/pdfReportGenerator';

interface SeatExplorerProps {
  initialDistrict?: string;
}

export const SeatExplorer: React.FC<SeatExplorerProps> = ({ initialDistrict }) => {
  const { t, isBengali } = useLanguage();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState<string>(initialDistrict || 'All');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [selectedSeatType, setSelectedSeatType] = useState<string>(initialDistrict || 'All');
  const [activeConstituency, setActiveConstituency] = useState<Constituency | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [downloadingSeatId, setDownloadingSeatId] = useState<string | null>(null);
  const [downloadSuccessSeatId, setDownloadSuccessSeatId] = useState<string | null>(null);

  const handleDownloadReport = (seat: Constituency, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    setDownloadingSeatId(seat.id);
    try {
      generateConstituencyPDF(seat, isBengali);
      setDownloadSuccessSeatId(seat.id);
      setTimeout(() => {
        setDownloadSuccessSeatId(null);
      }, 3000);
    } catch (err) {
      console.error('Failed to generate constituency PDF report:', err);
    } finally {
      setDownloadingSeatId(null);
    }
  };

  // Filter logic
  const filteredSeats = useMemo(() => {
    return SAMPLE_CONSTITUENCIES.filter(seat => {
      const matchesSearch = 
        seat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        seat.nameBn.includes(searchTerm) ||
        seat.code.toString().includes(searchTerm) ||
        seat.district.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesDistrict = selectedDistrict === 'All' || seat.district === selectedDistrict;
      const matchesRegion = selectedRegion === 'All' || seat.region === selectedRegion;
      const matchesType = selectedSeatType === 'All' || seat.type === selectedSeatType;

      return matchesSearch && matchesDistrict && matchesRegion && matchesType;
    });
  }, [searchTerm, selectedDistrict, selectedRegion, selectedSeatType]);

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header & Filter Controls */}
      <div className="bg-white border border-orange-100 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-orange-600" />
              <span>{t('navSeats')}</span>
            </h2>
            <p className="text-slate-500 text-xs mt-1 font-medium">
              {isBengali 
                ? 'পশ্চিমবঙ্গের বিধানসভা কেন্দ্রের বুথ সংগঠন, অতীতের ব্যবধান ও সামাজিক বিন্যাস পরিক্রমা' 
                : 'Assembly seat intel, historical victory margins, demographics, and ground preparedness scorecards'}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <div className="flex items-center bg-orange-50 p-1 rounded-xl border border-orange-200 text-xs">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  viewMode === 'grid'
                    ? 'bg-orange-500 text-white font-bold shadow-xs'
                    : 'text-slate-600 hover:text-orange-600'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span>{isBengali ? 'গ্রিড' : 'Grid'}</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  viewMode === 'map'
                    ? 'bg-orange-500 text-white font-bold shadow-xs'
                    : 'text-slate-600 hover:text-orange-600'
                }`}
              >
                <MapIcon className="w-3.5 h-3.5" />
                <span>{isBengali ? 'মানচিত্র' : 'Map View'}</span>
              </button>
            </div>

            <div className="text-xs bg-orange-50 px-3 py-1.5 rounded-xl border border-orange-200 text-slate-700 font-semibold">
              {isBengali ? 'মোট প্রদর্শিত:' : 'Showing:'} <span className="text-orange-600 font-bold">{filteredSeats.length}</span> {isBengali ? 'টি কেন্দ্র' : 'Key Seats'}
            </div>
          </div>
        </div>

        {/* Filter Inputs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full bg-orange-50/40 border border-orange-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>

          {/* Region Dropdown */}
          <div className="relative">
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full bg-white border border-orange-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-orange-500 cursor-pointer font-medium"
            >
              <option value="All">{t('filterByRegion')}</option>
              {REGIONS_LIST.map((reg) => (
                <option key={reg} value={reg}>{reg}</option>
              ))}
            </select>
          </div>

          {/* District Dropdown */}
          <div className="relative">
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full bg-white border border-orange-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-orange-500 cursor-pointer font-medium"
            >
              <option value="All">{t('filterByDistrict')}</option>
              {WEST_BENGAL_DISTRICTS.map((d) => (
                <option key={d.id} value={d.name}>
                  {isBengali ? d.nameBn : d.name} ({d.seats} {isBengali ? 'আসন' : 'seats'})
                </option>
              ))}
            </select>
          </div>

          {/* Reset Filters button */}
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedDistrict('All');
              setSelectedRegion('All');
              setSelectedSeatType('All');
            }}
            className="w-full bg-orange-50 hover:bg-orange-100 border border-orange-200 rounded-xl px-3 py-2 text-xs font-semibold text-orange-800 hover:text-orange-950 transition-colors"
          >
            {isBengali ? 'ফিল্টার মুছুন' : 'Reset All Filters'}
          </button>
        </div>
      </div>

      {/* Content Area: Map View or Seats Cards Grid */}
      {viewMode === 'map' ? (
        <WestBengalMap
          selectedDistrictName={selectedDistrict !== 'All' ? selectedDistrict : 'Kolkata'}
          onSelectDistrict={(dist) => {
            setSelectedDistrict(dist);
          }}
          onSelectConstituency={(seat) => {
            setActiveConstituency(seat);
          }}
        />
      ) : (
        /* Seats Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSeats.map((seat) => {
          const ratingColor = 
            seat.candidateScore.overallRating >= 90 ? 'text-emerald-600' :
            seat.candidateScore.overallRating >= 85 ? 'text-orange-600' : 'text-blue-600';

          return (
            <div
              key={seat.id}
              className="bg-white border border-orange-100 hover:border-orange-300 rounded-2xl p-5 shadow-2xs transition-all hover:shadow-md hover:translate-y-[-2px] flex flex-col justify-between group"
            >
              <div>
                {/* Top Badge Row */}
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-orange-700 bg-orange-50 px-2 py-0.5 rounded border border-orange-200">
                      #{seat.code}
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium">
                      {isBengali ? seat.districtBn : seat.district} • {seat.region}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 font-mono block">
                      LS: {seat.lokSabhaAffiliation}
                    </span>
                  </div>
                </div>

                {/* Constituency Name */}
                <h3 className="text-lg font-bold text-slate-900 mt-2 group-hover:text-orange-600 transition-colors">
                  {isBengali ? seat.nameBn : seat.name}
                  <span className="text-xs font-normal text-slate-500 ml-2">
                    ({isBengali ? seat.name : seat.nameBn})
                  </span>
                </h3>

                {/* 2021 & 2024 Past Results Strip */}
                <div className="grid grid-cols-2 gap-2 mt-3 p-2.5 bg-orange-50/40 rounded-xl border border-orange-100/80 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-500 block">{t('winner2021')}</span>
                    <span className="font-bold text-slate-800">
                      {seat.winner2021} <span className="text-[10px] text-slate-500 font-normal">({seat.winner2021Voteshare}%)</span>
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      {isBengali ? 'ব্যবধান:' : 'Margin:'} {seat.margin2021.toLocaleString()}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-500 block">{t('lead2024')}</span>
                    <span className="font-bold text-orange-600">
                      {seat.leadParty2024}
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      {isBengali ? 'লিড:' : 'Lead:'} +{seat.leadMargin2024.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Ground Preparedness Score Indicator */}
                <div className="mt-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600 font-medium">{t('groundReadiness')}</span>
                    <span className={`font-bold ${ratingColor}`}>
                      {seat.candidateScore.overallRating}/100
                    </span>
                  </div>
                  <div className="w-full bg-orange-100/80 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-orange-500 h-full rounded-full"
                      style={{ width: `${seat.candidateScore.overallRating}%` }}
                    />
                  </div>
                </div>

                {/* Key Issues Snippets */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(isBengali ? seat.keyIssuesBn : seat.keyIssues).slice(0, 2).map((issue, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] bg-orange-50 text-orange-800 px-2 py-0.5 rounded-full border border-orange-100 truncate max-w-[180px] font-medium"
                      title={issue}
                    >
                      • {issue}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons: View Details + Download Report */}
              <div className="mt-4 flex items-center gap-2">
                <button
                  onClick={() => setActiveConstituency(seat)}
                  className="flex-1 flex items-center justify-center gap-1.5 bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 rounded-xl text-xs transition-colors shadow-xs"
                >
                  <span>{t('viewDetails')}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={(e) => handleDownloadReport(seat, e)}
                  disabled={downloadingSeatId === seat.id}
                  className="px-3 py-2 bg-orange-50 hover:bg-orange-100 text-orange-800 font-bold rounded-xl text-xs transition-all border border-orange-200 flex items-center gap-1.5 shrink-0"
                  title={isBengali ? 'রিপোর্ট ডাউনলোড (PDF)' : 'Download PDF Dossier'}
                >
                  {downloadingSeatId === seat.id ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-orange-600" />
                  ) : downloadSuccessSeatId === seat.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Download className="w-3.5 h-3.5" />
                  )}
                  <span className="hidden sm:inline">{isBengali ? 'রিপোর্ট' : 'PDF'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
      )}

      {/* Seat Deep Dive Modal */}
      {activeConstituency && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-orange-200 rounded-2xl max-w-2xl w-full p-6 shadow-2xl relative my-8 text-slate-800">
            
            {/* Close Button */}
            <button
              onClick={() => setActiveConstituency(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 bg-orange-50 p-1.5 rounded-full transition-colors border border-orange-100"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pr-8">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold text-orange-700 bg-orange-50 px-2.5 py-1 rounded-lg border border-orange-200">
                  Seat #{activeConstituency.code}
                </span>
                <div>
                  <h3 className="text-xl font-black text-slate-900">
                    {isBengali ? activeConstituency.nameBn : activeConstituency.name}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    {isBengali ? activeConstituency.districtBn : activeConstituency.district} • {activeConstituency.region}
                    {' | '}Lok Sabha: {activeConstituency.lokSabhaAffiliation}
                  </p>
                </div>
              </div>

              {/* Quick Download Header Button */}
              <button
                type="button"
                onClick={() => handleDownloadReport(activeConstituency)}
                disabled={downloadingSeatId === activeConstituency.id}
                className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-orange-500 hover:bg-orange-600 text-white transition-all shadow-xs"
              >
                {downloadingSeatId === activeConstituency.id ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : downloadSuccessSeatId === activeConstituency.id ? (
                  <Check className="w-3.5 h-3.5 text-white" />
                ) : (
                  <Download className="w-3.5 h-3.5" />
                )}
                <span>{isBengali ? 'রিপোর্ট ডাউনলোড (PDF)' : 'Download Report'}</span>
              </button>
            </div>

            {/* Historical Performance & Benchmark Section */}
            <div className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                <BarChart2 className="w-3.5 h-3.5 text-orange-600" />
                <span>{isBengali ? 'ঐতিহাসিক নির্বাচনী ফলাফল ও ২০২৪ সমীক্ষা' : 'Historical Performance & Benchmarks'}</span>
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="bg-orange-50/50 p-3 rounded-xl border border-orange-100">
                  <span className="text-[10px] text-slate-500 block">{t('winner2021')}</span>
                  <span className="text-sm font-bold text-slate-900 block">
                    {activeConstituency.winner2021}
                  </span>
                  <span className="text-[10px] text-slate-500">
                    {activeConstituency.winner2021Voteshare}% ({isBengali ? 'ব্যবধান:' : 'Margin:'} +{activeConstituency.margin2021.toLocaleString()})
                  </span>
                </div>

                <div className="bg-orange-50/50 p-3 rounded-xl border border-orange-100">
                  <span className="text-[10px] text-slate-500 block">{t('lead2024')}</span>
                  <span className={`text-sm font-bold block ${activeConstituency.leadParty2024 === 'AITC' ? 'text-emerald-700' : 'text-orange-700'}`}>
                    {activeConstituency.leadParty2024}
                  </span>
                  <span className="text-[10px] text-slate-500">
                    {isBengali ? 'লিড:' : 'Lead:'} +{activeConstituency.leadMargin2024.toLocaleString()}
                  </span>
                </div>

                <div className="bg-orange-50/50 p-3 rounded-xl border border-orange-100">
                  <span className="text-[10px] text-slate-500 block">{isBengali ? 'মোট ভোটার' : 'Total Electorate'}</span>
                  <span className="text-sm font-bold text-slate-900 block">
                    {activeConstituency.totalVoters.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-blue-600 font-medium">
                    {isBengali ? 'ভোটদানের হার:' : 'Turnout:'} {activeConstituency.turnout2021}%
                  </span>
                </div>

                <div className="bg-orange-50/50 p-3 rounded-xl border border-orange-100">
                  <span className="text-[10px] text-slate-500 block">{isBengali ? 'প্রয়োজনীয় সুইং' : 'Required Swing'}</span>
                  <span className="text-sm font-bold text-orange-600 block">
                    ~{((activeConstituency.leadMargin2024 / ((activeConstituency.totalVoters * activeConstituency.turnout2021) / 100)) * 50).toFixed(1)}%
                  </span>
                  <span className="text-[10px] text-slate-500">
                    {isBengali ? 'ব্যবধান:' : 'Gap:'} {activeConstituency.leadMargin2024.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* 2026 fictional simulation and sample readiness highlights */}
            <div className="mt-5 p-4 rounded-xl bg-orange-50/70 border border-orange-200/80">
              <div className="flex items-center justify-between mb-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-orange-700 flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>{isBengali ? '২০২৬ বঙ্গ সেনা কল্পিত সিমুলেশন ও প্রস্তুতি' : '2026 Banga Sena Fictional Simulation & Readiness'}</span>
                </h4>
                <span className="text-xs font-mono font-bold bg-orange-500 text-white px-2 py-0.5 rounded-lg shadow-2xs">
                  {activeConstituency.candidateScore.overallRating}/100 Rating
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs mb-3">
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-600 font-medium">{t('groundReadiness')}</span>
                    <span className="font-bold text-slate-900">{activeConstituency.candidateScore.groundReadiness}%</span>
                  </div>
                  <div className="w-full bg-orange-200/50 rounded-full h-1.5">
                    <div className="bg-orange-500 h-1.5 rounded-full" style={{ width: `${activeConstituency.candidateScore.groundReadiness}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-600 font-medium">{t('boothCommittees')}</span>
                    <span className="font-bold text-emerald-700">{activeConstituency.candidateScore.boothCommittees}%</span>
                  </div>
                  <div className="w-full bg-orange-200/50 rounded-full h-1.5">
                    <div className="bg-emerald-600 h-1.5 rounded-full" style={{ width: `${activeConstituency.candidateScore.boothCommittees}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-600 font-medium">{t('voterOutreach')}</span>
                    <span className="font-bold text-blue-700">{activeConstituency.candidateScore.voterOutreach}%</span>
                  </div>
                  <div className="w-full bg-orange-200/50 rounded-full h-1.5">
                    <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: `${activeConstituency.candidateScore.voterOutreach}%` }}></div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-2.5 border border-orange-100 text-[11px] text-slate-700 flex items-center justify-between shadow-2xs">
                <div>
                  <span className="font-bold text-orange-700">
                    {isBengali ? 'সম্ভাব্য ভোটহার:' : 'Projected Voteshare:'}{' '}
                  </span>
                  <span className="font-medium">~{(18.5 + (activeConstituency.candidateScore.groundReadiness - 70) * 0.4).toFixed(1)}%</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-emerald-700">
                    {isBengali ? 'জয়ের সম্ভাবনা:' : 'Win Probability:'}{' '}
                  </span>
                  <span className="font-medium">{Math.min(92, Math.round(activeConstituency.candidateScore.overallRating * 0.95))}%</span>
                </div>
              </div>
            </div>

            {/* Demographic Stats */}
            <div className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                {t('demographics')}
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="bg-orange-50/50 p-3 rounded-xl border border-orange-100">
                  <span className="text-[10px] text-slate-500 block">{t('ruralUrban')}</span>
                  <span className="text-sm font-bold text-slate-900">
                    {activeConstituency.demographics.ruralPercent}% / {activeConstituency.demographics.urbanPercent}%
                  </span>
                </div>

                <div className="bg-orange-50/50 p-3 rounded-xl border border-orange-100">
                  <span className="text-[10px] text-slate-500 block">{t('scStPercent')}</span>
                  <span className="text-sm font-bold text-orange-700">
                    {activeConstituency.demographics.scStPercent}%
                  </span>
                </div>

                <div className="bg-orange-50/50 p-3 rounded-xl border border-orange-100">
                  <span className="text-[10px] text-slate-500 block">{t('minorityPercent')}</span>
                  <span className="text-sm font-bold text-emerald-700">
                    {activeConstituency.demographics.minorityPercent}%
                  </span>
                </div>

                <div className="bg-orange-50/50 p-3 rounded-xl border border-orange-100">
                  <span className="text-[10px] text-slate-500 block">{isBengali ? 'সক্রিয় বুথ সংখ্যা' : 'Active Booths'}</span>
                  <span className="text-sm font-bold text-blue-700">
                    {activeConstituency.bangaSenaCandidate?.boothCount || 280} Booths
                  </span>
                </div>
              </div>
            </div>

            {/* Key Local Demands / Issues */}
            <div className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                {t('keyLocalIssues')}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(isBengali ? activeConstituency.keyIssuesBn : activeConstituency.keyIssues).map((issue, idx) => (
                  <div key={idx} className="flex items-start gap-2 bg-orange-50/40 p-2 rounded-lg border border-orange-100 text-xs text-slate-700 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0"></span>
                    <span>{issue}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cadre Leadership Card */}
            {activeConstituency.bangaSenaCandidate && (
              <div className="mt-5 p-4 rounded-xl bg-orange-50/60 border border-orange-200">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-orange-600 block">
                      {t('bangaSenaIncharge')}
                    </span>
                    <h5 className="text-sm font-bold text-slate-900 mt-0.5">
                      {isBengali ? activeConstituency.bangaSenaCandidate.nameBn : activeConstituency.bangaSenaCandidate.name}
                    </h5>
                    <p className="text-xs text-slate-500 font-medium">
                      {activeConstituency.bangaSenaCandidate.designation}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-slate-500 block">{t('boothCommittees')}</span>
                    <span className="text-sm font-bold text-orange-600">
                      {activeConstituency.bangaSenaCandidate.boothCount} Active
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-orange-200/60">
                  <div className="flex items-center gap-1.5 text-xs text-slate-700 font-mono font-medium">
                    <Phone className="w-3.5 h-3.5 text-orange-600" />
                    <span>{activeConstituency.bangaSenaCandidate.contactNumber}</span>
                  </div>

                  <button
                    onClick={() => {
                      alert(isBengali ? 'ক্যাডার ইন-চার্জকে নোটিফিকেশন পাঠানো হয়েছে।' : 'Dispatch alert sent to Constituency In-Charge.');
                    }}
                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition-colors shadow-2xs"
                  >
                    {t('contactCadre')}
                  </button>
                </div>
              </div>
            )}

            {/* Modal Bottom Action Bar */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-orange-100">
              <button
                type="button"
                onClick={() => handleDownloadReport(activeConstituency)}
                disabled={downloadingSeatId === activeConstituency.id}
                className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white font-black px-4 py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-2 shadow-md shadow-orange-500/20 active:scale-95"
              >
                {downloadingSeatId === activeConstituency.id ? (
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                ) : downloadSuccessSeatId === activeConstituency.id ? (
                  <Check className="w-4 h-4 text-white" />
                ) : (
                  <Download className="w-4 h-4" />
                )}
                <span>
                  {downloadingSeatId === activeConstituency.id 
                    ? (isBengali ? 'PDF তৈরি হচ্ছে...' : 'Generating PDF Report...') 
                    : downloadSuccessSeatId === activeConstituency.id 
                      ? (isBengali ? 'রিপোর্ট ডাউনলোড সম্পন্ন!' : 'Report Downloaded!') 
                      : (isBengali ? 'পূর্ণাঙ্গ নির্বাচনী ডোসিয়ার ডাউনলোড (PDF)' : 'Download Full Constituency PDF Dossier')}
                </span>
              </button>

              <button
                onClick={() => setActiveConstituency(null)}
                className="w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-5 py-2.5 rounded-xl text-xs transition-colors text-center"
              >
                {t('close')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

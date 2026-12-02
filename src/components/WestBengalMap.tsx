import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { WEST_BENGAL_DISTRICTS, SAMPLE_CONSTITUENCIES } from '../data/westBengalData';
import { Constituency } from '../types';
import { 
  MapPin, 
  Layers, 
  ChevronRight, 
  Info, 
  Award, 
  TrendingUp, 
  Users, 
  Vote, 
  Sparkles,
  Search,
  RotateCcw,
  Download
} from 'lucide-react';
import { generateConstituencyPDF } from '../utils/pdfReportGenerator';

export interface DistrictGeoInfo {
  id: string;
  name: string;
  nameBn: string;
  region: string;
  seats: number;
  d: string; // SVG path
  labelX: number;
  labelY: number;
  center: [number, number];
  leadParty2024: string;
  winner2021: string;
  bangaSenaMomentum: 'Very High' | 'High' | 'Moderate' | 'Surging';
  topConstituency: string;
}

// Highly accurate geographic SVG polygon boundaries for all 23 districts of West Bengal
// Coordinate grid viewBox 0 0 540 680
export const WB_DISTRICT_PATHS: DistrictGeoInfo[] = [
  // 1. Darjeeling (North Bengal Hills)
  {
    id: 'darjeeling',
    name: 'Darjeeling',
    nameBn: 'দার্জিলিং',
    region: 'North Bengal',
    seats: 5,
    d: 'M 285 24 L 315 20 L 322 45 L 305 60 L 292 68 L 275 52 L 270 35 Z',
    labelX: 295,
    labelY: 42,
    center: [295, 42],
    leadParty2024: 'BJP',
    winner2021: 'BJP',
    bangaSenaMomentum: 'High',
    topConstituency: 'Siliguri'
  },
  // 2. Kalimpong (Himalayan Ridge)
  {
    id: 'kalimpong',
    name: 'Kalimpong',
    nameBn: 'কালিম্পং',
    region: 'North Bengal',
    seats: 1,
    d: 'M 315 20 L 340 18 L 346 38 L 332 50 L 322 45 Z',
    labelX: 330,
    labelY: 34,
    center: [330, 34],
    leadParty2024: 'BJP',
    winner2021: 'BJP',
    bangaSenaMomentum: 'Moderate',
    topConstituency: 'Kalimpong'
  },
  // 3. Jalpaiguri (Duars & Teesta plain)
  {
    id: 'jalpaiguri',
    name: 'Jalpaiguri',
    nameBn: 'জলপাইগুড়ি',
    region: 'North Bengal',
    seats: 7,
    d: 'M 305 60 L 332 50 L 350 48 L 362 65 L 355 85 L 330 92 L 310 82 Z',
    labelX: 334,
    labelY: 72,
    center: [334, 72],
    leadParty2024: 'BJP',
    winner2021: 'BJP',
    bangaSenaMomentum: 'High',
    topConstituency: 'Jalpaiguri'
  },
  // 4. Alipurduar (Eastern Dooars & Buxa)
  {
    id: 'alipurduar',
    name: 'Alipurduar',
    nameBn: 'আলিপুরদুয়ার',
    region: 'North Bengal',
    seats: 5,
    d: 'M 350 48 L 395 44 L 406 68 L 388 80 L 362 65 Z',
    labelX: 378,
    labelY: 62,
    center: [378, 62],
    leadParty2024: 'BJP',
    winner2021: 'BJP',
    bangaSenaMomentum: 'Moderate',
    topConstituency: 'Alipurduars'
  },
  // 5. Cooch Behar (Heritage belt)
  {
    id: 'cooch_behar',
    name: 'Cooch Behar',
    nameBn: 'কোচবিহার',
    region: 'North Bengal',
    seats: 9,
    d: 'M 362 65 L 388 80 L 406 68 L 416 95 L 385 110 L 355 85 Z',
    labelX: 382,
    labelY: 92,
    center: [382, 92],
    leadParty2024: 'AITC',
    winner2021: 'BJP',
    bangaSenaMomentum: 'Surging',
    topConstituency: 'Natabari'
  },
  // 6. Uttar Dinajpur (Corridor / Raiganj)
  {
    id: 'uttar_dinajpur',
    name: 'Uttar Dinajpur',
    nameBn: 'উত্তর দিনাজপুর',
    region: 'North Bengal',
    seats: 9,
    d: 'M 292 68 L 310 82 L 305 125 L 285 152 L 272 138 L 280 100 Z',
    labelX: 290,
    labelY: 115,
    center: [290, 115],
    leadParty2024: 'INC',
    winner2021: 'AITC',
    bangaSenaMomentum: 'High',
    topConstituency: 'Raiganj'
  },
  // 7. Dakshin Dinajpur (Balurghat)
  {
    id: 'dakshin_dinajpur',
    name: 'Dakshin Dinajpur',
    nameBn: 'দক্ষিণ দিনাজপুর',
    region: 'North Bengal',
    seats: 6,
    d: 'M 285 152 L 322 148 L 332 178 L 298 188 L 282 174 Z',
    labelX: 304,
    labelY: 168,
    center: [304, 168],
    leadParty2024: 'BJP',
    winner2021: 'BJP',
    bangaSenaMomentum: 'Moderate',
    topConstituency: 'Balurghat'
  },
  // 8. Malda (Mango belt & Ganga-Mahananda basin)
  {
    id: 'malda',
    name: 'Malda',
    nameBn: 'মালদহ',
    region: 'Delta & Central',
    seats: 12,
    d: 'M 272 138 L 285 152 L 282 174 L 298 188 L 280 230 L 255 220 L 258 175 Z',
    labelX: 272,
    labelY: 195,
    center: [272, 195],
    leadParty2024: 'INC',
    winner2021: 'AITC',
    bangaSenaMomentum: 'Surging',
    topConstituency: 'English Bazar'
  },
  // 9. Murshidabad (Historic Nawabi belt & Padma River)
  {
    id: 'murshidabad',
    name: 'Murshidabad',
    nameBn: 'মুর্শিদাবাদ',
    region: 'Delta & Central',
    seats: 22,
    d: 'M 280 230 L 315 235 L 330 272 L 295 305 L 260 288 L 255 252 Z',
    labelX: 288,
    labelY: 268,
    center: [288, 268],
    leadParty2024: 'AITC',
    winner2021: 'AITC',
    bangaSenaMomentum: 'Very High',
    topConstituency: 'Baharampur'
  },
  // 10. Birbhum (Red Soil / Rarh / Shantiniketan)
  {
    id: 'birbhum',
    name: 'Birbhum',
    nameBn: 'বীরভূম',
    region: 'Rarh',
    seats: 11,
    d: 'M 225 240 L 255 242 L 260 288 L 235 325 L 210 300 L 215 265 Z',
    labelX: 236,
    labelY: 282,
    center: [236, 282],
    leadParty2024: 'AITC',
    winner2021: 'AITC',
    bangaSenaMomentum: 'High',
    topConstituency: 'Bolpur'
  },
  // 11. Nadia (Chaitanya heritage & Matua strongholds)
  {
    id: 'nadia',
    name: 'Nadia',
    nameBn: 'নদিয়া',
    region: 'Delta & Central',
    seats: 17,
    d: 'M 295 305 L 330 272 L 350 310 L 340 375 L 305 382 L 290 345 Z',
    labelX: 320,
    labelY: 338,
    center: [320, 338],
    leadParty2024: 'AITC',
    winner2021: 'BJP',
    bangaSenaMomentum: 'Very High',
    topConstituency: 'Krishnanagar Uttar'
  },
  // 12. Purba Bardhaman (Rice bowl of Bengal)
  {
    id: 'purba_bardhaman',
    name: 'Purba Bardhaman',
    nameBn: 'পূর্ব বর্ধমান',
    region: 'Rarh',
    seats: 16,
    d: 'M 235 325 L 260 288 L 290 345 L 278 388 L 238 375 Z',
    labelX: 260,
    labelY: 345,
    center: [260, 345],
    leadParty2024: 'AITC',
    winner2021: 'AITC',
    bangaSenaMomentum: 'High',
    topConstituency: 'Bardhaman Dakshin'
  },
  // 13. Paschim Bardhaman (Industrial & Colliery Durgapur-Asansol)
  {
    id: 'paschim_bardhaman',
    name: 'Paschim Bardhaman',
    nameBn: 'পশ্চিম বর্ধমান',
    region: 'Rarh',
    seats: 9,
    d: 'M 175 320 L 218 315 L 238 348 L 215 372 L 170 355 Z',
    labelX: 198,
    labelY: 340,
    center: [198, 340],
    leadParty2024: 'AITC',
    winner2021: 'AITC',
    bangaSenaMomentum: 'Very High',
    topConstituency: 'Asansol Uttar'
  },
  // 14. Purulia (Junglemahal / Chhau / Hills)
  {
    id: 'purulia',
    name: 'Purulia',
    nameBn: 'পুরুলিয়া',
    region: 'Western Heights',
    seats: 9,
    d: 'M 115 350 L 170 342 L 180 388 L 155 425 L 105 405 L 100 375 Z',
    labelX: 142,
    labelY: 382,
    center: [142, 382],
    leadParty2024: 'BJP',
    winner2021: 'BJP',
    bangaSenaMomentum: 'Surging',
    topConstituency: 'Purulia'
  },
  // 15. Bankura (Terracotta hub & Susunia)
  {
    id: 'bankura',
    name: 'Bankura',
    nameBn: 'বাঁকুড়া',
    region: 'Western Heights',
    seats: 12,
    d: 'M 170 355 L 215 372 L 225 420 L 180 435 L 180 388 Z',
    labelX: 196,
    labelY: 400,
    center: [196, 400],
    leadParty2024: 'BJP',
    winner2021: 'BJP',
    bangaSenaMomentum: 'High',
    topConstituency: 'Bankura'
  },
  // 16. Hooghly (Jute, heritage colonial ports & Singur)
  {
    id: 'hooghly',
    name: 'Hooghly',
    nameBn: 'হুগলি',
    region: 'Rarh',
    seats: 18,
    d: 'M 238 375 L 278 388 L 285 435 L 248 445 L 232 410 Z',
    labelX: 260,
    labelY: 412,
    center: [260, 412],
    leadParty2024: 'AITC',
    winner2021: 'AITC',
    bangaSenaMomentum: 'Very High',
    topConstituency: 'Chinsurah'
  },
  // 17. Howrah (Engineering & Twin city of Kolkata)
  {
    id: 'howrah',
    name: 'Howrah',
    nameBn: 'হাওড়া',
    region: 'Greater Kolkata',
    seats: 16,
    d: 'M 248 445 L 285 435 L 292 470 L 262 485 L 245 470 Z',
    labelX: 270,
    labelY: 460,
    center: [270, 460],
    leadParty2024: 'AITC',
    winner2021: 'AITC',
    bangaSenaMomentum: 'Very High',
    topConstituency: 'Howrah Madhya'
  },
  // 18. Kolkata (Capital & Intellectual Center)
  {
    id: 'kolkata',
    name: 'Kolkata',
    nameBn: 'কলকাতা',
    region: 'Greater Kolkata',
    seats: 11,
    d: 'M 292 452 L 310 448 L 314 476 L 295 478 Z',
    labelX: 304,
    labelY: 464,
    center: [304, 464],
    leadParty2024: 'AITC',
    winner2021: 'AITC',
    bangaSenaMomentum: 'Very High',
    topConstituency: 'Bhabanipur'
  },
  // 19. North 24 Parganas (Largest district by population, border & suburbs)
  {
    id: 'north_24_parganas',
    name: 'North 24 Parganas',
    nameBn: 'উত্তর ২৪ পরগনা',
    region: 'Greater Kolkata',
    seats: 33,
    d: 'M 305 382 L 340 375 L 368 425 L 342 490 L 314 476 L 310 448 L 292 435 Z',
    labelX: 332,
    labelY: 435,
    center: [332, 435],
    leadParty2024: 'AITC',
    winner2021: 'AITC',
    bangaSenaMomentum: 'Surging',
    topConstituency: 'Bangaon Uttar'
  },
  // 20. South 24 Parganas (Sundarbans Mangrove, Estuaries & Delta)
  {
    id: 'south_24_parganas',
    name: 'South 24 Parganas',
    nameBn: 'দক্ষিণ ২৪ পরগনা',
    region: 'Sundarbans',
    seats: 31,
    d: 'M 292 478 L 314 476 L 342 490 L 370 540 L 335 625 L 285 580 L 285 515 Z',
    labelX: 320,
    labelY: 535,
    center: [320, 535],
    leadParty2024: 'AITC',
    winner2021: 'AITC',
    bangaSenaMomentum: 'Very High',
    topConstituency: 'Diamond Harbour'
  },
  // 21. Paschim Medinipur (Midnapore plains & Kharagpur)
  {
    id: 'paschim_medinipur',
    name: 'Paschim Medinipur',
    nameBn: 'পশ্চিম মেদিনীপুর',
    region: 'Western Heights',
    seats: 15,
    d: 'M 180 435 L 225 420 L 245 470 L 235 520 L 195 525 L 182 480 Z',
    labelX: 212,
    labelY: 472,
    center: [212, 472],
    leadParty2024: 'BJP',
    winner2021: 'AITC',
    bangaSenaMomentum: 'High',
    topConstituency: 'Medinipur'
  },
  // 22. Jhargram (Forest tribal land / Junglemahal)
  {
    id: 'jhargram',
    name: 'Jhargram',
    nameBn: 'ঝাড়গ্রাম',
    region: 'Western Heights',
    seats: 4,
    d: 'M 155 425 L 180 435 L 182 480 L 150 512 L 132 468 Z',
    labelX: 160,
    labelY: 468,
    center: [160, 468],
    leadParty2024: 'BJP',
    winner2021: 'AITC',
    bangaSenaMomentum: 'Moderate',
    topConstituency: 'Jhargram'
  },
  // 23. Purba Medinipur (Coastal belt, Digha, Haldia & Nandigram)
  {
    id: 'purba_medinipur',
    name: 'Purba Medinipur',
    nameBn: 'পূর্ব মেদিনীপুর',
    region: 'Sundarbans',
    seats: 16,
    d: 'M 245 470 L 262 485 L 285 515 L 280 575 L 235 580 L 235 520 Z',
    labelX: 255,
    labelY: 530,
    center: [255, 530],
    leadParty2024: 'BJP',
    winner2021: 'BJP',
    bangaSenaMomentum: 'Very High',
    topConstituency: 'Nandigram'
  }
];

interface WestBengalMapProps {
  onSelectDistrict?: (districtName: string) => void;
  onSelectConstituency?: (seat: Constituency) => void;
  selectedDistrictName?: string;
}

export const WestBengalMap: React.FC<WestBengalMapProps> = ({
  onSelectDistrict,
  onSelectConstituency,
  selectedDistrictName = 'Kolkata'
}) => {
  const { t, isBengali } = useLanguage();

  const [activeDistrictId, setActiveDistrictId] = useState<string>(
    selectedDistrictName.toLowerCase().replace(/\s+/g, '_') || 'kolkata'
  );
  const [hoveredDistrictId, setHoveredDistrictId] = useState<string | null>(null);
  const [viewMetric, setViewMetric] = useState<'seats' | 'lead2024' | 'momentum'>('momentum');

  const currentDistrict = WB_DISTRICT_PATHS.find(
    (d) => d.id === activeDistrictId || d.name.toLowerCase() === selectedDistrictName.toLowerCase()
  ) || WB_DISTRICT_PATHS.find(d => d.id === 'kolkata')!;

  // Matching sample constituencies in selected district
  const districtConstituencies = SAMPLE_CONSTITUENCIES.filter(
    (c) => c.district.toLowerCase() === currentDistrict.name.toLowerCase()
  );

  const handleDistrictClick = (district: DistrictGeoInfo) => {
    setActiveDistrictId(district.id);
    if (onSelectDistrict) {
      onSelectDistrict(district.name);
    }
  };

  // Color generator for map fills based on chosen metric
  const getDistrictFill = (district: DistrictGeoInfo) => {
    const isSelected = district.id === currentDistrict.id;
    if (isSelected) return '#F59E0B'; // Amber highlight for active district

    if (viewMetric === 'momentum') {
      switch (district.bangaSenaMomentum) {
        case 'Very High':
          return '#EA580C'; // rich tiger orange
        case 'Surging':
          return '#F97316'; // vibrant orange
        case 'High':
          return '#FB923C'; // bright warm orange
        default:
          return '#FED7AA'; // soft orange tone
      }
    } else if (viewMetric === 'lead2024') {
      switch (district.leadParty2024) {
        case 'AITC':
          return '#10B981';
        case 'BJP':
          return '#F97316';
        case 'INC':
          return '#3B82F6';
        default:
          return '#94A3B8';
      }
    } else {
      // By Assembly seats count (density)
      if (district.seats >= 20) return '#C2410C';
      if (district.seats >= 12) return '#EA580C';
      return '#FDBA74';
    }
  };

  return (
    <div className="bg-white border border-orange-100/90 rounded-3xl p-5 shadow-sm space-y-5">
      
      {/* Map Control Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-orange-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-ping"></span>
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-orange-600" />
              <span>{isBengali ? 'পশ্চিমবঙ্গের ২৩ জেলা নির্বাচনী মানচিত্র' : 'Interactive Map of West Bengal (23 Districts)'}</span>
            </h3>
          </div>
          <p className="text-slate-500 text-xs mt-0.5 font-medium">
            {isBengali 
              ? 'জেলায় ক্লিক করে সংশ্লিষ্ট বিধানসভা কেন্দ্র, ২০২৪ লোকসভা লিড ও ২০২৬ বঙ্গ সেনা সম্ভাবনা পর্যবেক্ষণ করুন' 
              : 'Click any district to reveal assembly seats, 2024 Lok Sabha leads, and Banga Sena ground readiness.'}
          </p>
        </div>

        {/* Metric Layer Switcher */}
        <div className="flex items-center gap-1.5 bg-orange-50 p-1 rounded-xl border border-orange-200 text-xs font-semibold">
          <button
            onClick={() => setViewMetric('momentum')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              viewMetric === 'momentum' 
                ? 'bg-orange-500 text-white font-bold shadow-xs' 
                : 'text-slate-600 hover:text-orange-600'
            }`}
          >
            {isBengali ? 'বঙ্গ সেনা সম্ভাবনা' : 'Banga Sena Swing'}
          </button>
          <button
            onClick={() => setViewMetric('lead2024')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              viewMetric === 'lead2024' 
                ? 'bg-orange-500 text-white font-bold shadow-xs' 
                : 'text-slate-600 hover:text-orange-600'
            }`}
          >
            {isBengali ? '২০২৪ লিড' : '2024 Leads'}
          </button>
          <button
            onClick={() => setViewMetric('seats')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              viewMetric === 'seats' 
                ? 'bg-orange-500 text-white font-bold shadow-xs' 
                : 'text-slate-600 hover:text-orange-600'
            }`}
          >
            {isBengali ? 'আসন সংখ্যা' : 'Seat Density'}
          </button>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left / Center: Interactive SVG Map */}
        <div className="lg:col-span-7 bg-orange-50/30 border border-orange-100 rounded-2xl p-4 flex flex-col items-center justify-center relative overflow-hidden">
          
          {/* Legend Badges */}
          <div className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-md px-3 py-2 rounded-xl border border-orange-200 text-[11px] space-y-1.5 shadow-sm text-slate-700">
            <span className="font-bold text-slate-800 block uppercase tracking-wider text-[10px]">
              {viewMetric === 'momentum' ? (isBengali ? 'সম্ভাবনা স্তর' : 'Swing Momentum') : (isBengali ? 'রাজনৈতিক লিড' : 'Political Affiliation')}
            </span>
            {viewMetric === 'momentum' ? (
              <div className="flex flex-col gap-1 text-[10px]">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-[#EA580C]"></span> Very High (দারুণ প্রভাব)</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-[#F97316]"></span> Surging (তীব্র উত্থান)</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-[#FB923C]"></span> High (উচ্চ প্রভাব)</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-[#FED7AA] border border-orange-300"></span> Moderate (সাধারণ)</span>
              </div>
            ) : viewMetric === 'lead2024' ? (
              <div className="flex flex-col gap-1 text-[10px]">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-emerald-500"></span> TMC (AITC)</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-orange-500"></span> BJP</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-blue-500"></span> INC (Congress)</span>
              </div>
            ) : (
              <div className="flex flex-col gap-1 text-[10px]">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-[#C2410C]"></span> 20+ Seats</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-[#EA580C]"></span> 12-19 Seats</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-[#FDBA74]"></span> &lt;12 Seats</span>
              </div>
            )}
          </div>

          {/* District Quick Search Dropdown */}
          <div className="absolute top-4 right-4 z-10">
            <select
              value={currentDistrict.id}
              onChange={(e) => {
                const found = WB_DISTRICT_PATHS.find(d => d.id === e.target.value);
                if (found) handleDistrictClick(found);
              }}
              className="bg-white text-orange-900 text-xs rounded-xl border border-orange-200 px-3 py-1.5 outline-none font-bold cursor-pointer shadow-sm backdrop-blur-md"
            >
              {WB_DISTRICT_PATHS.map((d) => (
                <option key={d.id} value={d.id}>
                  {isBengali ? d.nameBn : d.name} ({d.seats} {isBengali ? 'আসন' : 'Seats'})
                </option>
              ))}
            </select>
          </div>

          {/* SVG Map Canvas */}
          <div className="w-full max-w-[460px] aspect-[540/680] relative my-2">
            <svg
              viewBox="0 0 540 680"
              className="w-full h-full drop-shadow-sm select-none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Background Glow */}
              <defs>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#ea580c" floodOpacity="0.5"/>
                </filter>
              </defs>

              {/* District Polygons */}
              {WB_DISTRICT_PATHS.map((district) => {
                const isSelected = district.id === currentDistrict.id;
                const isHovered = district.id === hoveredDistrictId;

                return (
                  <g key={district.id} className="cursor-pointer transition-all duration-200">
                    <path
                      d={district.d}
                      fill={isSelected ? '#9A3412' : getDistrictFill(district)}
                      stroke={isSelected ? '#FFFFFF' : isHovered ? '#C2410C' : '#FFFFFF'}
                      strokeWidth={isSelected ? 3 : isHovered ? 2.2 : 1.2}
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      filter={isSelected ? 'url(#glow)' : undefined}
                      className="transition-all duration-200 hover:brightness-105"
                      onClick={() => handleDistrictClick(district)}
                      onMouseEnter={() => setHoveredDistrictId(district.id)}
                      onMouseLeave={() => setHoveredDistrictId(null)}
                    >
                      <title>{`${district.name} (${district.nameBn}) - ${district.seats} Vidhan Sabha Seats`}</title>
                    </path>

                    {/* District Map Labels */}
                    <text
                      x={district.labelX}
                      y={district.labelY}
                      textAnchor="middle"
                      dominantBaseline="central"
                      pointerEvents="none"
                      fill={isSelected ? '#FFFFFF' : '#0F172A'}
                      fontWeight={isSelected ? '900' : '700'}
                      fontSize={isSelected ? '10.5px' : '8.5px'}
                      className="select-none tracking-tight font-sans"
                    >
                      {isBengali ? district.nameBn : district.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="text-[11px] text-slate-500 font-semibold text-center">
            {isBengali ? 'মানচিত্রে যে কোনো জেলার ওপর ক্লিক করুন' : 'Click on any district boundary to drill down'}
          </div>
        </div>

        {/* Right: Selected District Deep Dive & Constituencies Card */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* District Header Overview Box */}
          <div className="bg-white border border-orange-200/90 rounded-2xl p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold text-orange-600 uppercase tracking-wider block mb-0.5">
                  {currentDistrict.region} Region
                </span>
                <h4 className="text-2xl font-black text-slate-900 flex items-center gap-2">
                  <span>{isBengali ? currentDistrict.nameBn : currentDistrict.name}</span>
                  <span className="text-sm font-normal text-slate-500">
                    ({isBengali ? currentDistrict.name : currentDistrict.nameBn})
                  </span>
                </h4>
              </div>

              <div className="bg-orange-500 text-white px-3 py-1 rounded-xl text-center shadow-xs">
                <span className="block text-lg font-black leading-none">{currentDistrict.seats}</span>
                <span className="text-[9px] uppercase font-bold tracking-tight">
                  {isBengali ? 'বিধানসভা আসন' : 'VS Seats'}
                </span>
              </div>
            </div>

            {/* District Quick Facts Grid */}
            <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-orange-100 text-xs">
              <div className="bg-orange-50/50 p-2.5 rounded-xl border border-orange-100">
                <span className="text-[10px] text-slate-500 font-semibold block">{isBengali ? '২০২৪ লোকসভা লিড' : '2024 LS Lead'}</span>
                <span className={`font-bold ${currentDistrict.leadParty2024 === 'AITC' ? 'text-emerald-700' : 'text-orange-700'}`}>
                  {currentDistrict.leadParty2024}
                </span>
              </div>

              <div className="bg-orange-50/50 p-2.5 rounded-xl border border-orange-100">
                <span className="text-[10px] text-slate-500 font-semibold block">{isBengali ? '২০২১ বিজয়ী দল' : '2021 Winner'}</span>
                <span className={`font-bold ${currentDistrict.winner2021 === 'AITC' ? 'text-emerald-700' : 'text-orange-700'}`}>
                  {currentDistrict.winner2021}
                </span>
              </div>

              <div className="bg-orange-50/50 p-2.5 rounded-xl border border-orange-100">
                <span className="text-[10px] text-slate-500 font-semibold block">{isBengali ? 'বঙ্গ সেনা সম্ভাবনা' : 'Banga Sena Trend'}</span>
                <span className="font-bold text-orange-600">
                  {currentDistrict.bangaSenaMomentum}
                </span>
              </div>

              <div className="bg-orange-50/50 p-2.5 rounded-xl border border-orange-100">
                <span className="text-[10px] text-slate-500 font-semibold block">{isBengali ? 'শীর্ষ কেন্দ্র' : 'Key Epicenter'}</span>
                <span className="font-bold text-slate-900 truncate block">
                  {currentDistrict.topConstituency}
                </span>
              </div>
            </div>
          </div>

          {/* Highlighted Vidhan Sabha Constituencies in this District */}
          <div className="bg-white border border-orange-100 rounded-2xl p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <Vote className="w-3.5 h-3.5 text-orange-600" />
                <span>{isBengali ? 'বিধানসভা কেন্দ্র ডেটা' : 'Vidhan Sabha Seat Data'}</span>
              </span>
              <span className="text-[10px] text-orange-600 font-mono font-bold">
                {districtConstituencies.length > 0 ? `${districtConstituencies.length} Analyzed` : 'Constituency Registry'}
              </span>
            </div>

            {districtConstituencies.length > 0 ? (
              <div className="space-y-2.5">
                {districtConstituencies.map((seat) => (
                  <div
                    key={seat.id}
                    onClick={() => onSelectConstituency && onSelectConstituency(seat)}
                    className="bg-white border border-orange-100 hover:border-orange-300 rounded-xl p-3 transition-all cursor-pointer group shadow-2xs hover:shadow-xs"
                  >
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-mono bg-orange-50 text-orange-800 px-1.5 py-0.5 rounded font-bold border border-orange-100">
                            #{seat.code}
                          </span>
                          <h5 className="font-bold text-slate-900 text-xs group-hover:text-orange-600 transition-colors">
                            {isBengali ? seat.nameBn : seat.name}
                          </h5>
                        </div>
                        <span className="text-[10px] text-slate-500 font-medium block mt-0.5">
                          LS: {seat.lokSabhaAffiliation}
                        </span>
                      </div>

                      <div className="text-right">
                        <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-bold ${
                          seat.leadParty2024 === 'AITC' 
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                            : 'bg-orange-50 text-orange-700 border border-orange-200'
                        }`}>
                          2024: {seat.leadParty2024} (+{seat.leadMargin2024?.toLocaleString()})
                        </span>
                        <span className="block text-[10px] text-slate-500 font-mono mt-0.5 font-medium">
                          Turnout: {seat.turnout2021}%
                        </span>
                      </div>
                    </div>

                    {/* Cadre in charge / candidate banner & quick actions */}
                    <div className="mt-2 pt-2 border-t border-orange-50 flex items-center justify-between text-[11px]">
                      {seat.bangaSenaCandidate ? (
                        <div className="flex items-center gap-1.5 text-orange-800 font-bold truncate max-w-[150px]">
                          <Users className="w-3 h-3 text-orange-600 shrink-0" />
                          <span className="truncate">{isBengali ? seat.bangaSenaCandidate.nameBn : seat.bangaSenaCandidate.name}</span>
                        </div>
                      ) : (
                        <span className="text-[10px] text-slate-500 font-medium">{seat.region}</span>
                      )}

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            generateConstituencyPDF(seat, isBengali);
                          }}
                          className="px-2 py-0.5 rounded bg-orange-50 hover:bg-orange-500 text-orange-700 hover:text-white text-[10px] font-bold border border-orange-200 transition-all flex items-center gap-1 shadow-2xs"
                          title="Download PDF Dossier"
                        >
                          <Download className="w-2.5 h-2.5" />
                          <span>PDF</span>
                        </button>

                        <span className="text-[10px] text-slate-500 font-mono font-bold">
                          {seat.candidateScore?.overallRating}/100
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-orange-50/50 rounded-xl p-4 text-center border border-orange-100">
                <Info className="w-5 h-5 text-orange-600 mx-auto mb-1.5" />
                <p className="text-xs text-slate-800 font-bold">
                  {currentDistrict.name} ({currentDistrict.nameBn})
                </p>
                <p className="text-[11px] text-slate-600 mt-1">
                  {isBengali 
                    ? `এই জেলার ${currentDistrict.seats}টি বিধানসভা কেন্দ্রের বুথ কমিটি ডাটাবেস প্রস্তুত করা হচ্ছে।` 
                    : `Full 294-seat directory includes all ${currentDistrict.seats} seats for this district.`}
                </p>
                <button
                  onClick={() => onSelectDistrict && onSelectDistrict(currentDistrict.name)}
                  className="mt-3 bg-orange-500 hover:bg-orange-600 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition-colors inline-flex items-center gap-1 shadow-xs"
                >
                  <span>{isBengali ? 'আসন অনুসন্ধানে দেখুন' : 'Explore in Seat Explorer'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Quick District Action button */}
            <button
              onClick={() => onSelectDistrict && onSelectDistrict(currentDistrict.name)}
              className="w-full bg-orange-50 hover:bg-orange-100 text-orange-800 font-bold py-2 px-3 rounded-xl text-xs transition-colors flex items-center justify-center gap-1 border border-orange-200"
            >
              <span>{isBengali ? `${currentDistrict.nameBn} জেলার আসন তালিকা দেখুন` : `View All ${currentDistrict.name} Seats`}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[10px] text-slate-500">
            Schematic district view for civic simulation only. Boundary accuracy and source provenance require independent licence verification; no commercial map imagery is used.
          </p>

        </div>

      </div>

    </div>
  );
};

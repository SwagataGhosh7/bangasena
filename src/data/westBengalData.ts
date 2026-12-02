import { Constituency, ElectionSummary, RegionType } from '../types';

export const WEST_BENGAL_DISTRICTS = [
  { id: 'darjeeling', name: 'Darjeeling', nameBn: 'দার্জিলিং', region: 'North Bengal' as RegionType, seats: 5 },
  { id: 'kalimpong', name: 'Kalimpong', nameBn: 'কালিম্পং', region: 'North Bengal' as RegionType, seats: 1 },
  { id: 'jalpaiguri', name: 'Jalpaiguri', nameBn: 'জলপাইগুড়ি', region: 'North Bengal' as RegionType, seats: 7 },
  { id: 'alipurduar', name: 'Alipurduar', nameBn: 'আলিপুরদুয়ার', region: 'North Bengal' as RegionType, seats: 5 },
  { id: 'cooch_behar', name: 'Cooch Behar', nameBn: 'কোচবিহার', region: 'North Bengal' as RegionType, seats: 9 },
  { id: 'uttar_dinajpur', name: 'Uttar Dinajpur', nameBn: 'উত্তর দিনাজপুর', region: 'North Bengal' as RegionType, seats: 9 },
  { id: 'dakshin_dinajpur', name: 'Dakshin Dinajpur', nameBn: 'দক্ষিণ দিনাজপুর', region: 'North Bengal' as RegionType, seats: 6 },
  { id: 'malda', name: 'Malda', nameBn: 'মালদহ', region: 'Delta & Central' as RegionType, seats: 12 },
  { id: 'murshidabad', name: 'Murshidabad', nameBn: 'মুর্শিদাবাদ', region: 'Delta & Central' as RegionType, seats: 22 },
  { id: 'nadia', name: 'Nadia', nameBn: 'নদিয়া', region: 'Delta & Central' as RegionType, seats: 17 },
  { id: 'north_24_parganas', name: 'North 24 Parganas', nameBn: 'উত্তর ২৪ পরগনা', region: 'Greater Kolkata' as RegionType, seats: 33 },
  { id: 'south_24_parganas', name: 'South 24 Parganas', nameBn: 'দক্ষিণ ২৪ পরগনা', region: 'Sundarbans' as RegionType, seats: 31 },
  { id: 'kolkata', name: 'Kolkata', nameBn: 'কলকাতা', region: 'Greater Kolkata' as RegionType, seats: 11 },
  { id: 'howrah', name: 'Howrah', nameBn: 'হাওড়া', region: 'Greater Kolkata' as RegionType, seats: 16 },
  { id: 'hooghly', name: 'Hooghly', nameBn: 'হুগলি', region: 'Rarh' as RegionType, seats: 18 },
  { id: 'purba_medinipur', name: 'Purba Medinipur', nameBn: 'পূর্ব মেদিনীপুর', region: 'Sundarbans' as RegionType, seats: 16 },
  { id: 'paschim_medinipur', name: 'Paschim Medinipur', nameBn: 'পশ্চিম মেদিনীপুর', region: 'Western Heights' as RegionType, seats: 15 },
  { id: 'jhargram', name: 'Jhargram', nameBn: 'ঝাড়গ্রাম', region: 'Western Heights' as RegionType, seats: 4 },
  { id: 'bankura', name: 'Bankura', nameBn: 'বাঁকুড়া', region: 'Western Heights' as RegionType, seats: 12 },
  { id: 'purulia', name: 'Purulia', nameBn: 'পুরুলিয়া', region: 'Western Heights' as RegionType, seats: 9 },
  { id: 'purba_bardhaman', name: 'Purba Bardhaman', nameBn: 'পূর্ব বর্ধমান', region: 'Rarh' as RegionType, seats: 16 },
  { id: 'paschim_bardhaman', name: 'Paschim Bardhaman', nameBn: 'পশ্চিম বর্ধমান', region: 'Rarh' as RegionType, seats: 9 },
  { id: 'birbhum', name: 'Birbhum', nameBn: 'বীরভূম', region: 'Rarh' as RegionType, seats: 11 },
];

export const LOK_SABHA_CONSTITUENCIES = [
  'Cooch Behar', 'Alipurduars', 'Jalpaiguri', 'Darjeeling', 'Raiganj', 'Balurghat',
  'Maldaha Uttar', 'Maldaha Dakshin', 'Jangipur', 'Baharampur', 'Murshidabad',
  'Krishnanagar', 'Ranaghat', 'Bangaon', 'Barrackpore', 'Howrah', 'Uluberia',
  'Sreerampur', 'Hooghly', 'Arambagh', 'Tamluk', 'Kanthi', 'Ghatal', 'Jhargram',
  'Medinipur', 'Purulia', 'Bankura', 'Bishnupur', 'Bardhaman Purba', 'Bardhaman-Durgapur',
  'Asansol', 'Bolpur', 'Birbhum', 'Dum Dum', 'Barasat', 'Basirhat', 'Jaynagar',
  'Mathurapur', 'Diamond Harbour', 'Jadavpur', 'Kolkata Dakshin', 'Kolkata Uttar'
];

// Coverage registers are intentionally factual in scope, not inferred electoral data.
export const NATIONAL_COVERAGE = {
  lokSabhaConstituencies: 543,
  westBengalLokSabhaConstituencies: 42,
  westBengalAssemblyConstituencies: 294,
} as const;

export const ASSEMBLY_CONSTITUENCY_CODES = Array.from(
  { length: NATIONAL_COVERAGE.westBengalAssemblyConstituencies },
  (_, index) => index + 1,
);

export const REGIONS_LIST: RegionType[] = [
  'North Bengal',
  'Delta & Central',
  'Greater Kolkata',
  'Sundarbans',
  'Rarh',
  'Western Heights'
];

export const ELECTION_SUMMARY: ElectionSummary = {
  totalVidhanSeats: 294,
  totalLokSabhaSeats: 42,
  districtsCount: 23,
  registeredElectors: 75834000,
  results2021: [
    { party: 'Trinamool Congress (AITC)', seats: 213, voteshare: 47.94, color: '#10B981' },
    { party: 'Bharatiya Janata Party (BJP)', seats: 77, voteshare: 38.15, color: '#F97316' },
    { party: 'Left-Congress Alliance', seats: 2, voteshare: 7.66, color: '#EF4444' },
    { party: 'Others & Independent', seats: 2, voteshare: 6.25, color: '#94A3B8' }
  ],
  results2024Leads: [
    { party: 'Trinamool Congress (AITC)', assemblyLeads: 192, lokSabhaSeats: 29, voteshare: 45.76, color: '#10B981' },
    { party: 'Bharatiya Janata Party (BJP)', assemblyLeads: 90, lokSabhaSeats: 12, voteshare: 38.73, color: '#F97316' },
    { party: 'Indian National Congress (INC)', assemblyLeads: 12, lokSabhaSeats: 1, voteshare: 4.68, color: '#3B82F6' },
    { party: 'CPI(M) / Left', assemblyLeads: 0, lokSabhaSeats: 0, voteshare: 5.67, color: '#EF4444' }
  ]
};

// Key sample of constituencies across Bengal representing all regions and key battles
export const SAMPLE_CONSTITUENCIES: Constituency[] = [
  {
    id: 'wb-216',
    code: 216,
    name: 'Bhabanipur',
    nameBn: 'ভবানীপুর',
    type: 'Vidhan Sabha',
    district: 'Kolkata',
    districtBn: 'কলকাতা',
    region: 'Greater Kolkata',
    lokSabhaAffiliation: 'Kolkata Dakshin',
    totalVoters: 206412,
    turnout2021: 71.9,
    winner2021: 'AITC',
    winner2021Voteshare: 71.9,
    runnerUp2021: 'BJP',
    margin2021: 58835,
    leadParty2024: 'AITC',
    leadMargin2024: 34200,
    keyIssues: ['Urban drainage', 'Heritage conservation', 'Business tax relief', 'Youth tech employment'],
    keyIssuesBn: ['নিকাশি ব্যবস্থা', 'ঐতিহ্যবাহী ভবন সংরক্ষণ', 'ব্যবসায়িক কর ছাড়', 'তথ্যপ্রযুক্তি কর্মসংস্থান'],
    demographics: { ruralPercent: 0, urbanPercent: 100, scStPercent: 8, minorityPercent: 24 },
    candidateScore: { groundReadiness: 94, boothCommittees: 96, voterOutreach: 91, overallRating: 94 },
    bangaSenaCandidate: {
      name: 'Dr. Debabrata Mukhopadhyay',
      nameBn: 'ডঃ দেবব্রত মুখোপাধ্যায়',
      designation: 'State Vice President & Urban Strategy Head',
      contactNumber: '+91 98301 22411',
      boothCount: 287
    }
  },
  {
    id: 'wb-210',
    code: 210,
    name: 'Nandigram',
    nameBn: 'নন্দীগ্রাম',
    type: 'Vidhan Sabha',
    district: 'Purba Medinipur',
    districtBn: 'পূর্ব মেদিনীপুর',
    region: 'Sundarbans',
    lokSabhaAffiliation: 'Tamluk',
    totalVoters: 257890,
    turnout2021: 88.0,
    winner2021: 'BJP',
    winner2021Voteshare: 48.3,
    runnerUp2021: 'AITC',
    margin2021: 1956,
    leadParty2024: 'BJP',
    leadMargin2024: 8400,
    keyIssues: ['Agricultural modernization', 'Betel leaf MSP guarantee', 'Coastal embankments', 'Panchayat transparency'],
    keyIssuesBn: ['কৃষি আধুনিকীকরণ', 'পান চাষের ন্যূনতম সহায়ক মূল্য', 'উপকূলীয় নদীবাঁধ', 'পঞ্চায়েত স্বচ্ছতা'],
    demographics: { ruralPercent: 91, urbanPercent: 9, scStPercent: 14, minorityPercent: 27 },
    candidateScore: { groundReadiness: 92, boothCommittees: 89, voterOutreach: 94, overallRating: 92 },
    bangaSenaCandidate: {
      name: 'Subhasish Mondal',
      nameBn: 'শুভাশিষ মন্ডল',
      designation: 'Peasants Wing Convener & Medinipur In-Charge',
      contactNumber: '+91 94340 78210',
      boothCount: 355
    }
  },
  {
    id: 'wb-023',
    code: 23,
    name: 'Siliguri',
    nameBn: 'শিলিগুড়ি',
    type: 'Vidhan Sabha',
    district: 'Darjeeling',
    districtBn: 'দার্জিলিং',
    region: 'North Bengal',
    lokSabhaAffiliation: 'Darjeeling',
    totalVoters: 228490,
    turnout2021: 76.4,
    winner2021: 'BJP',
    winner2021Voteshare: 49.8,
    runnerUp2021: 'CPI(M)',
    margin2021: 35586,
    leadParty2024: 'BJP',
    leadMargin2024: 28900,
    keyIssues: ['North Bengal logistic hub', 'Tea garden wage parity', 'Tourism infrastructure', 'Clean Mahananda river'],
    keyIssuesBn: ['উত্তরবঙ্গ লজিস্টিক হাব', 'চা শ্রমিক মজুরি সুরক্ষা', 'পর্যটন পরিকাঠামো', 'মহানন্দা নদী সংস্কার'],
    demographics: { ruralPercent: 12, urbanPercent: 88, scStPercent: 19, minorityPercent: 12 },
    candidateScore: { groundReadiness: 88, boothCommittees: 85, voterOutreach: 89, overallRating: 87 },
    bangaSenaCandidate: {
      name: 'Anirban Roychowdhury',
      nameBn: 'অনির্বাণ রায়চৌধুরী',
      designation: 'North Bengal Zonal Coordinator',
      contactNumber: '+91 97330 45112',
      boothCount: 298
    }
  },
  {
    id: 'wb-095',
    code: 95,
    name: 'Bangaon Uttar',
    nameBn: 'বনগাঁ উত্তর',
    type: 'Vidhan Sabha',
    district: 'North 24 Parganas',
    districtBn: 'উত্তর ২৪ পরগনা',
    region: 'Greater Kolkata',
    lokSabhaAffiliation: 'Bangaon',
    totalVoters: 245600,
    turnout2021: 82.5,
    winner2021: 'BJP',
    winner2021Voteshare: 48.9,
    runnerUp2021: 'AITC',
    margin2021: 10488,
    leadParty2024: 'BJP',
    leadMargin2024: 12100,
    keyIssues: ['Matua development board', 'Border trade corridor', 'Local train frequency', 'Drinking water salinity'],
    keyIssuesBn: ['মতুয়া উন্নয়ন বোর্ড', 'সীমান্ত বাণিজ্য করিডোর', 'লোকাল ট্রেন বৃদ্ধি', 'পানীয় জলের লবণাক্ততা'],
    demographics: { ruralPercent: 68, urbanPercent: 32, scStPercent: 49, minorityPercent: 18 },
    candidateScore: { groundReadiness: 90, boothCommittees: 91, voterOutreach: 88, overallRating: 90 },
    bangaSenaCandidate: {
      name: 'Santanu Biswas',
      nameBn: 'শান্তনু বিশ্বাস',
      designation: 'Refugee Rights Cell Leader',
      contactNumber: '+91 98311 90812',
      boothCount: 310
    }
  },
  {
    id: 'wb-167',
    code: 167,
    name: 'Maniktala',
    nameBn: 'মানিকতলা',
    type: 'Vidhan Sabha',
    district: 'Kolkata',
    districtBn: 'কলকাতা',
    region: 'Greater Kolkata',
    lokSabhaAffiliation: 'Kolkata Uttar',
    totalVoters: 210500,
    turnout2021: 65.2,
    winner2021: 'AITC',
    winner2021Voteshare: 52.4,
    runnerUp2021: 'BJP',
    margin2021: 20238,
    leadParty2024: 'AITC',
    leadMargin2024: 18450,
    keyIssues: ['Old market modernization', 'Canal beautification', 'Primary healthcare centers', 'Senior citizen recreation'],
    keyIssuesBn: ['প্রাচীন বাজার সংস্কার', 'খাল সংস্কার ও সৌন্দর্য্যায়ন', 'স্বাস্থ্যকেন্দ্রের মানোন্নয়ন', 'প্রবীণ নাগরিক সুরক্ষা'],
    demographics: { ruralPercent: 0, urbanPercent: 100, scStPercent: 11, minorityPercent: 16 },
    candidateScore: { groundReadiness: 86, boothCommittees: 87, voterOutreach: 85, overallRating: 86 },
    bangaSenaCandidate: {
      name: 'Smt. Piyali Sen',
      nameBn: 'শ্রীমতী পিয়ালী সেন',
      designation: 'Women Wing General Secretary',
      contactNumber: '+91 98305 66782',
      boothCount: 260
    }
  },
  {
    id: 'wb-280',
    code: 280,
    name: 'Asansol Uttar',
    nameBn: 'আসানসোল উত্তর',
    type: 'Vidhan Sabha',
    district: 'Paschim Bardhaman',
    districtBn: 'পশ্চিম বর্ধমান',
    region: 'Rarh',
    lokSabhaAffiliation: 'Asansol',
    totalVoters: 275400,
    turnout2021: 72.8,
    winner2021: 'AITC',
    winner2021Voteshare: 51.1,
    runnerUp2021: 'BJP',
    margin2021: 21110,
    leadParty2024: 'AITC',
    leadMargin2024: 15600,
    keyIssues: ['Colliery worker safety & pensions', 'Industrial revival', 'Air quality monitoring', 'Skill centers for youth'],
    keyIssuesBn: ['কয়লাখনি শ্রমিক নিরাপত্তা ও পেনশন', 'শিল্প পুনরুজ্জীবন', 'বায়ু দূষণ নিয়ন্ত্রণ', 'যুব দক্ষতা বিকাশ'],
    demographics: { ruralPercent: 15, urbanPercent: 85, scStPercent: 18, minorityPercent: 29 },
    candidateScore: { groundReadiness: 89, boothCommittees: 86, voterOutreach: 87, overallRating: 87 },
    bangaSenaCandidate: {
      name: 'Tapan Kumar Bannerjee',
      nameBn: 'তপন কুমার ব্যানার্জি',
      designation: 'Industrial & Labor Syndicate Head',
      contactNumber: '+91 94341 55678',
      boothCount: 340
    }
  },
  {
    id: 'wb-134',
    code: 134,
    name: 'Diamond Harbour',
    nameBn: 'ডায়মন্ড হারবার',
    type: 'Vidhan Sabha',
    district: 'South 24 Parganas',
    districtBn: 'দক্ষিণ ২৪ পরগনা',
    region: 'Sundarbans',
    lokSabhaAffiliation: 'Diamond Harbour',
    totalVoters: 268900,
    turnout2021: 85.3,
    winner2021: 'AITC',
    winner2021Voteshare: 57.2,
    runnerUp2021: 'BJP',
    margin2021: 39696,
    leadParty2024: 'AITC',
    leadMargin2024: 68000,
    keyIssues: ['Fishermen subsidies', 'Cyclone shelters', 'Cold storage for horticulture', 'Road connectivity to Sundarbans'],
    keyIssuesBn: ['মৎস্যজীবী ভর্তুকি', 'ঘূর্ণিঝড় আশ্রয়কেন্দ্র', 'সবজি ও ফলের কোল্ড স্টোরেজ', 'সুন্দরবন সংযোগকারী সড়ক'],
    demographics: { ruralPercent: 78, urbanPercent: 22, scStPercent: 21, minorityPercent: 41 },
    candidateScore: { groundReadiness: 91, boothCommittees: 93, voterOutreach: 90, overallRating: 91 },
    bangaSenaCandidate: {
      name: 'Kamalendu Gayen',
      nameBn: 'কমলেন্দু গায়েন',
      designation: 'Sundarbans Coastal Development In-Charge',
      contactNumber: '+91 98322 11904',
      boothCount: 362
    }
  },
  {
    id: 'wb-242',
    code: 242,
    name: 'Purulia',
    nameBn: 'পুরুলিয়া',
    type: 'Vidhan Sabha',
    district: 'Purulia',
    districtBn: 'পুরুলিয়া',
    region: 'Western Heights',
    lokSabhaAffiliation: 'Purulia',
    totalVoters: 248200,
    turnout2021: 78.4,
    winner2021: 'BJP',
    winner2021Voteshare: 44.5,
    runnerUp2021: 'INC',
    margin2021: 6585,
    leadParty2024: 'BJP',
    leadMargin2024: 9200,
    keyIssues: ['Drinking water supply', 'Lac cultivation MSP', 'Chhau folk artists stipend', 'Check dams for irrigation'],
    keyIssuesBn: ['পানীয় জল সরবরাহ', 'লাক্ষা চাষের ন্যায্য মূল্য', 'ছৌ শিল্পীদের সরকারি ভাতা', 'সেচের জন্য চেক ড্যাম'],
    demographics: { ruralPercent: 72, urbanPercent: 28, scStPercent: 38, minorityPercent: 14 },
    candidateScore: { groundReadiness: 85, boothCommittees: 83, voterOutreach: 86, overallRating: 85 },
    bangaSenaCandidate: {
      name: 'Biren Mahato',
      nameBn: 'বীরেন মাহাতো',
      designation: 'Junglemahal Grassroots Coordinator',
      contactNumber: '+91 94740 33890',
      boothCount: 315
    }
  },
  {
    id: 'wb-066',
    code: 66,
    name: 'Baharampur',
    nameBn: 'বহরমপুর',
    type: 'Vidhan Sabha',
    district: 'Murshidabad',
    districtBn: 'মুর্শিদাবাদ',
    region: 'Delta & Central',
    lokSabhaAffiliation: 'Baharampur',
    totalVoters: 254100,
    turnout2021: 77.2,
    winner2021: 'BJP',
    winner2021Voteshare: 44.9,
    runnerUp2021: 'INC',
    margin2021: 26972,
    leadParty2024: 'AITC',
    leadMargin2024: 12400,
    keyIssues: ['Silk saree weaving revival', 'Ganga erosion prevention', 'District hospital super-specialty', 'Agro-processing units'],
    keyIssuesBn: ['মুর্শিদাবাদ সিল্ক পুনরুজ্জীবন', 'গঙ্গা ভাঙন রোধ', 'জেলা হাসপাতালের মানোন্নয়ন', 'কৃষি প্রক্রিয়াকরণ কারখানা'],
    demographics: { ruralPercent: 42, urbanPercent: 58, scStPercent: 15, minorityPercent: 58 },
    candidateScore: { groundReadiness: 87, boothCommittees: 84, voterOutreach: 88, overallRating: 86 },
    bangaSenaCandidate: {
      name: 'Sheikh Masood Alam',
      nameBn: 'শেখ মাসুদ আলম',
      designation: 'Minority Affairs & Heritage Cell Convener',
      contactNumber: '+91 98319 88720',
      boothCount: 322
    }
  },
  {
    id: 'wb-287',
    code: 287,
    name: 'Bolpur',
    nameBn: 'বোলপুর',
    type: 'Vidhan Sabha',
    district: 'Birbhum',
    districtBn: 'বীরভূম',
    region: 'Rarh',
    lokSabhaAffiliation: 'Bolpur',
    totalVoters: 261400,
    turnout2021: 83.1,
    winner2021: 'AITC',
    winner2021Voteshare: 50.4,
    runnerUp2021: 'BJP',
    margin2021: 22064,
    leadParty2024: 'AITC',
    leadMargin2024: 31200,
    keyIssues: ['Tagore cultural heritage protection', 'Tribal forest land rights', 'Red soil water conservation', 'Sonajhuri market regularization'],
    keyIssuesBn: ['রবীন্দ্র সাংস্কৃতিক ঐতিহ্য সুরক্ষা', 'আদিবাসী পাট্টা ও বন অধিকার', 'রাঙামাটি জল সংরক্ষণ', 'সোনাঝুরি হাট স্থায়ী ব্যবস্থাপনা'],
    demographics: { ruralPercent: 64, urbanPercent: 36, scStPercent: 32, minorityPercent: 28 },
    candidateScore: { groundReadiness: 93, boothCommittees: 92, voterOutreach: 91, overallRating: 92 },
    bangaSenaCandidate: {
      name: 'Sougata Ghosh',
      nameBn: 'সৌগত ঘোষ',
      designation: 'Youth Wing State Coordinator',
      contactNumber: '+91 94342 99011',
      boothCount: 334
    }
  },
  {
    id: 'wb-083',
    code: 83,
    name: 'Krishnanagar Uttar',
    nameBn: 'কৃষ্ণনগর উত্তর',
    type: 'Vidhan Sabha',
    district: 'Nadia',
    districtBn: 'নদিয়া',
    region: 'Delta & Central',
    lokSabhaAffiliation: 'Krishnanagar',
    totalVoters: 239800,
    turnout2021: 80.9,
    winner2021: 'BJP',
    winner2021Voteshare: 53.6,
    runnerUp2021: 'AITC',
    margin2021: 35082,
    leadParty2024: 'AITC',
    leadMargin2024: 8900,
    keyIssues: ['Clay doll & handicraft artisan park', 'National Highway bypass', 'Jalangi river desiltation', 'Youth employment hub'],
    keyIssuesBn: ['ঘূর্ণি মাটির পুতুল ও হস্তশিল্প পার্ক', 'জাতীয় সড়ক বাইপাস', 'জলঙ্গী নদী পলি সংস্কার', 'কর্মসংস্থান কেন্দ্র'],
    demographics: { ruralPercent: 38, urbanPercent: 62, scStPercent: 19, minorityPercent: 31 },
    candidateScore: { groundReadiness: 90, boothCommittees: 88, voterOutreach: 92, overallRating: 90 },
    bangaSenaCandidate: {
      name: 'Rupak Pal',
      nameBn: 'রূপক পাল',
      designation: 'Central Bengal District Secretary',
      contactNumber: '+91 97344 11200',
      boothCount: 304
    }
  },
  {
    id: 'wb-172',
    code: 172,
    name: 'Howrah Madhya',
    nameBn: 'হাওড়া মধ্য',
    type: 'Vidhan Sabha',
    district: 'Howrah',
    districtBn: 'হাওড়া',
    region: 'Greater Kolkata',
    lokSabhaAffiliation: 'Howrah',
    totalVoters: 263100,
    turnout2021: 71.3,
    winner2021: 'AITC',
    winner2021Voteshare: 58.1,
    runnerUp2021: 'BJP',
    margin2021: 46547,
    leadParty2024: 'AITC',
    leadMargin2024: 38000,
    keyIssues: ['Foundry & engineering MSME loans', 'Drainage during high tide', 'Modernization of Howrah bus terminal', 'Clean drinking water'],
    keyIssuesBn: ['ঢালাই ও ইঞ্জিনিয়ারিং কারখানা পুনরুজ্জীবন', 'জোয়ারের সময় জল জমা রোধ', 'হাওড়া বাস টার্মিনাল আধুনিকায়ন', 'বিশুদ্ধ পানীয় জল'],
    demographics: { ruralPercent: 0, urbanPercent: 100, scStPercent: 10, minorityPercent: 29 },
    candidateScore: { groundReadiness: 88, boothCommittees: 89, voterOutreach: 87, overallRating: 88 },
    bangaSenaCandidate: {
      name: 'Prabir Bhattacharya',
      nameBn: 'প্রবীর ভট্টাচার্য',
      designation: 'Howrah District President',
      contactNumber: '+91 98300 44551',
      boothCount: 328
    }
  }
];

// Helper to project seats based on simulated swing
export function calculateSeatProjection(swingPercent: number, turnoutShift: number, urbanShift: number) {
  // Baseline seats model calibrated to Bengal multi-cornered dynamics:
  // Base 2026 pre-swing:
  // AITC: 165 seats
  // BJP: 82 seats
  // Banga Sena (challenger grassroots force): 35 seats
  // Left-Cong: 10 seats
  // Others: 2 seats
  
  const bangaSenaGain = Math.round(swingPercent * 5.2 + (turnoutShift * 1.5) + (urbanShift * 2.1));
  const bangaSenaProjected = Math.max(12, Math.min(210, 35 + bangaSenaGain));
  
  // Losses distributed realistically based on who loses more to Banga Sena's regional appeal
  const aitcLoss = Math.round(bangaSenaGain * 0.58);
  const bjpLoss = Math.round(bangaSenaGain * 0.34);
  const leftLoss = Math.max(0, bangaSenaGain - aitcLoss - bjpLoss);

  const aitcProjected = Math.max(50, Math.min(220, 165 - aitcLoss));
  const bjpProjected = Math.max(30, Math.min(130, 82 - bjpLoss));
  const leftProjected = Math.max(2, Math.min(25, 10 - leftLoss));
  const others = 294 - (bangaSenaProjected + aitcProjected + bjpProjected + leftProjected);

  return [
    { party: 'Banga Sena (বঙ্গ সেনা)', seats: bangaSenaProjected, voteshare: +(18.5 + (swingPercent * 1.4)).toFixed(1), color: '#D97706', isOwn: true },
    { party: 'Trinamool Congress (AITC)', seats: aitcProjected, voteshare: +(43.0 - (swingPercent * 0.8)).toFixed(1), color: '#10B981', isOwn: false },
    { party: 'Bharatiya Janata Party (BJP)', seats: bjpProjected, voteshare: +(32.0 - (swingPercent * 0.5)).toFixed(1), color: '#F97316', isOwn: false },
    { party: 'Left-Congress Alliance', seats: leftProjected, voteshare: +(5.0 - (swingPercent * 0.1)).toFixed(1), color: '#EF4444', isOwn: false },
    { party: 'Others & Independent', seats: Math.max(1, others), voteshare: +(1.5).toFixed(1), color: '#94A3B8', isOwn: false }
  ];
}

export type RoleType = 'Citizen' | 'Candidate' | 'Volunteer' | 'Party Lead' | 'Administrator';

export type RegionType = 
  | 'North Bengal' 
  | 'Rarh' 
  | 'Western Heights' 
  | 'Sundarbans' 
  | 'Greater Kolkata'
  | 'Delta & Central';

export interface UserProfile {
  uid: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  role: RoleType;
  region: RegionType;
  city: string;
  district: string;
  vidhanSabhaKendra: string;
  lokSabhaKendra: string;
  profileImage?: string;
  joinedDate: string;
  isVerified: boolean;
}

export interface Constituency {
  id: string;
  code: number;
  name: string;
  nameBn: string;
  type: 'Vidhan Sabha' | 'Lok Sabha';
  district: string;
  districtBn: string;
  region: RegionType;
  lokSabhaAffiliation?: string;
  totalVoters: number;
  turnout2021: number;
  winner2021: string;
  winner2021Voteshare: number;
  runnerUp2021: string;
  margin2021: number;
  leadParty2024: string;
  leadMargin2024: number;
  keyIssues: string[];
  keyIssuesBn: string[];
  demographics: {
    ruralPercent: number;
    urbanPercent: number;
    scStPercent: number;
    minorityPercent: number;
  };
  candidateScore: {
    groundReadiness: number; // 0-100
    boothCommittees: number; // 0-100
    voterOutreach: number;   // 0-100
    overallRating: number;   // 0-100
  };
  bangaSenaCandidate?: {
    name: string;
    nameBn: string;
    designation: string;
    contactNumber: string;
    boothCount: number;
  };
}

export interface ElectionSummary {
  totalVidhanSeats: number;
  totalLokSabhaSeats: number;
  districtsCount: number;
  registeredElectors: number;
  results2021: {
    party: string;
    seats: number;
    voteshare: number;
    color: string;
  }[];
  results2024Leads: {
    party: string;
    assemblyLeads: number;
    lokSabhaSeats: number;
    voteshare: number;
    color: string;
  }[];
}

export interface ChatMessage {
  id: string;
  channel: string;
  senderUid: string;
  senderName: string;
  senderRole: RoleType;
  senderDistrict: string;
  senderAvatar?: string;
  text: string;
  timestamp: number;
  pinned?: boolean;
}

export interface OnlineUser {
  uid: string;
  name: string;
  role: RoleType;
  district: string;
  avatar?: string;
  channel: string;
}

export interface VideoParticipant {
  id: string;
  name: string;
  role: RoleType;
  district: string;
  isMuted: boolean;
  isVideoOff: boolean;
  isSpeaking?: boolean;
  isLocal?: boolean;
}

export type Language = 'en' | 'bn';

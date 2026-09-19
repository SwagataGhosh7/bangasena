export const PRISMA_SCHEMA = `// Prisma Schema for Banga Sena Political Tech Platform
// Database: PostgreSQL / Cloud SQL

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

enum Role {
  CITIZEN
  VOLUNTEER
  CANDIDATE
  PARTY_LEAD
}

enum Region {
  NORTH_BENGAL
  DELTA_CENTRAL
  GREATER_KOLKATA
  SUNDARBANS
  RARH
  WESTERN_HEIGHTS
}

enum SeatType {
  VIDHAN_SABHA
  LOK_SABHA
}

model User {
  id                 String    @id @default(uuid())
  firebaseUid        String    @unique
  fullName           String
  email              String    @unique
  phoneNumber        String?
  role               Role      @default(CITIZEN)
  region             Region
  city               String
  district           String
  vidhanSabhaKendra  String
  lokSabhaKendra     String
  profileImage       String?
  isVerified         Boolean   @default(false)
  createdAt          DateTime  @default(now())
  updatedAt          DateTime  @updatedAt

  // Relations
  messages           ChatMessage[]
  boothAssignments   BoothCommittee[]
  reports            GroundReport[]

  @@index([district, vidhanSabhaKendra])
  @@index([role])
}

model Constituency {
  id                 String     @id @default(uuid())
  code               Int        @unique
  name               String
  nameBn             String
  type               SeatType   @default(VIDHAN_SABHA)
  district           String
  region             Region
  lokSabhaId         String?
  totalVoters        Int
  turnout2021        Float
  winner2021         String
  winnerVoteshare2021 Float
  runnerUp2021       String
  margin2021         Int
  leadParty2024      String
  leadMargin2024     Int
  keyIssues          String[]
  demographics       Json       // { ruralPercent, urbanPercent, scStPercent, minorityPercent }
  candidateScore     Json       // { groundReadiness, boothCommittees, voterOutreach }
  
  boothCommittees    BoothCommittee[]
  electionResults    ElectionResult[]
  groundReports      GroundReport[]

  @@index([district])
  @@index([region])
}

model ElectionResult {
  id                 String       @id @default(uuid())
  year               Int          // 2021, 2024, 2026
  electionType       String       // Assembly, Parliamentary, By-Election
  constituencyId     String
  constituency       Constituency @relation(fields: [constituencyId], references: [id])
  partyName          String
  candidateName      String
  votesReceived      Int
  votesharePercent   Float
  rank               Int
  isWinner           Boolean      @default(false)

  @@index([constituencyId, year])
  @@index([partyName, year])
}

model BoothCommittee {
  id                 String       @id @default(uuid())
  constituencyId     String
  constituency       Constituency @relation(fields: [constituencyId], references: [id])
  boothNumber        Int
  boothName          String
  cadreInChargeId    String?
  cadreInCharge      User?        @relation(fields: [cadreInChargeId], references: [id])
  activeWorkersCount Int          @default(0)
  targetVoters       Int
  status             String       @default("ACTIVE") // ACTIVE, FORMING, VACANT

  @@unique([constituencyId, boothNumber])
}

model ChatMessage {
  id                 String    @id @default(uuid())
  channel            String
  senderId           String
  sender             User      @relation(fields: [senderId], references: [id])
  text               String
  pinned             Boolean   @default(false)
  createdAt          DateTime  @default(now())

  @@index([channel, createdAt])
}

model GroundReport {
  id                 String       @id @default(uuid())
  constituencyId     String
  constituency       Constituency @relation(fields: [constituencyId], references: [id])
  authorId           String
  author             User         @relation(fields: [authorId], references: [id])
  category           String       // RALLY, COMPLAINT, DEMOGRAPHIC_SURVEY, OPPOSITION_MOVE
  summary            String
  urgencyLevel       String       // LOW, MEDIUM, HIGH, CRITICAL
  createdAt          DateTime  @default(now())
}
`;

export const FIRESTORE_SCHEMA = `// Firestore Database Structure & Security Rules
// Project: Banga Sena (বঙ্গ সেনা)

/*
COLLECTIONS ARCHITECTURE:

1. /users/{userId}
   Document fields:
   - uid: string (Firebase Auth UID)
   - fullName: string
   - email: string
   - phoneNumber: string
   - role: 'Citizen' | 'Volunteer' | 'Candidate' | 'Party Lead'
   - region: string ('North Bengal' | 'Rarh' | 'Western Heights' | 'Sundarbans' | 'Greater Kolkata')
   - city: string
   - district: string (one of 23 West Bengal districts)
   - vidhanSabhaKendra: string (Assembly seat from 294)
   - lokSabhaKendra: string (Parliamentary seat from 42)
   - profileImage: string
   - isVerified: boolean
   - createdAt: timestamp
   - updatedAt: timestamp

2. /constituencies/{seatId}
   Document fields:
   - code: number (1 - 294)
   - name: string (e.g., "Bhabanipur")
   - nameBn: string (e.g., "ভবানীপুর")
   - district: string
   - region: string
   - totalVoters: number
   - turnout2021: number
   - winner2021: string
   - runnerUp2021: string
   - margin2021: number
   - leadParty2024: string
   - demographics: map { ruralPercent, urbanPercent, scStPercent, minorityPercent }
   - candidateScore: map { groundReadiness, boothCommittees, voterOutreach, overallRating }
   - bangaSenaCandidate: map { name, designation, contactNumber, boothCount }

3. /election_history/{resultId}
   Document fields:
   - year: number (2021 | 2024 | 2026)
   - constituencyId: string
   - party: string
   - votes: number
   - voteshare: number
   - status: 'WON' | 'RUNNER_UP' | 'LEAD'

4. /chat_channels/{channelId}/messages/{messageId}
   Document fields:
   - channel: string (e.g., "general-discussions", "district-coordination", "youth-wing")
   - senderUid: string
   - senderName: string
   - senderRole: string
   - senderDistrict: string
   - text: string
   - timestamp: timestamp
   - pinned: boolean
*/

// FIRESTORE SECURITY RULES (firestore.rules)
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function isOwner(userId) {
      return isAuthenticated() && request.auth.uid == userId;
    }
    
    function isPartyLead() {
      return isAuthenticated() && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'Party Lead';
    }

    match /users/{userId} {
      allow read: if isAuthenticated();
      allow create: if isAuthenticated() && request.auth.uid == userId;
      allow update: if isOwner(userId) || isPartyLead();
      allow delete: if isPartyLead();
    }

    match /constituencies/{seatId} {
      allow read: if true; // Public for voter transparency
      allow write: if isPartyLead();
    }

    match /chat_channels/{channelId}/messages/{messageId} {
      allow read: if isAuthenticated();
      allow create: if isAuthenticated() && request.resource.data.senderUid == request.auth.uid;
      allow update, delete: if isPartyLead() || 
        (isAuthenticated() && resource.data.senderUid == request.auth.uid);
    }
  }
}
`;

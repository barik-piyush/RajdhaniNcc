export type ReportYear =
  | 2016
  | 2017
  | 2018
  | 2019
  | 2020
  | 2021
  | 2022
  | 2023
  | 2024
  | 2025
  | 2026;

export type VerificationStatus =
  | 'verified'
  | 'partial'
  | 'duplicated-source'
  | 'board-supplemented';

export interface AnnualReportMeta {
  year: ReportYear;
  title: string;
  sessionLabel: string;
  imprintYear: string;
  pdfPageRange: string;
  pageCount: number;
  documentPath: string;
  fileSizeLabel: string;
  status: VerificationStatus;
  statusLabel: string;
  summary: string;
  documentedCadets: {
    total: number;
    sd: number;
    sw: number;
    uncoded?: number;
    note?: string;
  };
  hasCertificateResults: boolean;
  hasCareerRecords: boolean;
  campCount: number;
  activityCount: number;
  anomalies: string[];
  highlights: string[];
}

export interface OfficerRecord {
  slNo: number;
  rank: string;
  name: string;
  fromDate: string;
  toDate: string;
  isCurrentOnBoard?: boolean;
  sourceNote: string;
  additionalRecords?: string[];
}

export interface RollOfHonourEntry {
  slNo: number;
  rank?: string;
  name: string;
  remark: string;
  yearTag?: number;
  category: 'RDC' | 'TSC' | 'YEP' | 'SSB / Defence' | 'State / Institutional Award' | 'DG Medallion';
  sourceCitation: string;
}

export interface BatchStrengthRecord {
  reportYear: ReportYear;
  sessionLabel: string;
  thirdYear: number;
  secondYear: number;
  firstYear: number;
  total: number;
  sd: number;
  sw: number;
  uncoded?: number;
  rankHolders: string[];
  note?: string;
}

export interface CertificateCandidateResult {
  name: string;
  division: 'SD' | 'SW' | 'Unknown';
  status: 'PASS' | 'FAIL' | 'ABSENT';
  grade?: 'A' | 'B' | 'C';
  note?: string;
}

export interface CertificateExamRecord {
  year: 2016 | 2017 | 2018 | 2019;
  certificateType: 'B' | 'C';
  listed: number;
  appeared: number;
  absent: number;
  passed: number;
  failed: number;
  gradeA: number;
  gradeB: number;
  gradeC: number;
  passPercentageAppeared: string;
  sourcePages: string;
  note?: string;
  candidates: CertificateCandidateResult[];
}

export interface CareerPlacementRecord {
  id: string;
  reportYear: 2016 | 2017 | 2018 | 2019;
  slNoPrinted: number;
  name: string;
  organization: string;
  designation: string;
  dateOfJoining: string;
  nccBatch: string;
  sector: 'Armed Forces' | 'CAPF / Paramilitary' | 'Police & Fire / Forest' | 'Banking / Hospitality / Education / Sports';
  sourceCitation: string;
  duplicateNote?: string;
}

export type CampCategory =
  | 'CATC / ATC'
  | 'RDC / Pre-RDC / IGC'
  | 'TSC / Pre-TSC'
  | 'National Selection Camp (ALC)'
  | 'National / EBSB / NIC / Trekking'
  | 'Leadership (BLC / SSB)'
  | 'Army Attachment (AAC)'
  | 'Sports / Shooting / Officer Training';

export interface CampRecord {
  id: string;
  year: ReportYear;
  name: string;
  category: CampCategory;
  level: 'National' | 'National Selection Camp' | 'State / Group / Battalion' | 'Attachment' | 'Officer';
  dateRange: string;
  location: string;
  host?: string;
  participantCountLabel: string;
  participants?: string[];
  description?: string;
  sourceCitation: string;
  verificationNote?: string;
  image?: string;
}

export type ActivityCategory =
  | 'Swachh Bharat & Cleanliness'
  | 'Yoga & Fitness'
  | 'Environment & Plantation'
  | 'National Celebrations & Parades'
  | 'Blood Donation & Health'
  | 'COVID-19 Response'
  | 'Awareness & Community Outreach'
  | 'Sports & Volunteering'
  | 'Institutional & Cultural';

export interface ActivityRecord {
  id: string;
  year: ReportYear;
  title: string;
  category: ActivityCategory;
  date: string;
  location: string;
  participantCount?: string;
  description: string;
  sourceCitation: string;
  verificationNote?: string;
  image?: string;
}

export interface SyllabusTopic {
  code: string;
  title: string;
  firstYearHours: number;
  secondYearHours: number;
  thirdYearHours: number;
}

export interface SyllabusSubject {
  id: string;
  number: number;
  name: string;
  abbreviation: string;
  stream: 'Common' | 'Specialised';
  firstYearPeriods: number;
  secondYearPeriods: number;
  thirdYearPeriods: number;
  topics: SyllabusTopic[];
  verificationNote?: string;
}

export type GalleryCategory =
  | 'Unit Office & Boards'
  | 'Institutional Training'
  | 'Camps'
  | 'Parades & National Days'
  | 'Community Service'
  | 'Officer Training (PRCN)'
  | 'Achievements & Felicitation';

export interface GalleryPhoto {
  id: string;
  year: ReportYear;
  category: GalleryCategory;
  title: string;
  caption: string;
  src: string;
  width: number;
  height: number;
  pdfPage: number;
}

export interface TimelineMilestone {
  id: string;
  year: string;
  sortYear: number;
  era: 'Foundation (1972–1979)' | 'Pre-Archive Honours (2003–2015)' | 'Annual Archive (2016–2026)';
  title: string;
  summary: string;
  details: string[];
  sourceCitation: string;
  status: VerificationStatus;
  image?: string;
}

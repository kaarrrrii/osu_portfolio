export const portfolioTabs = ["ogu", "education", "achievements"] as const;

export type PortfolioTab = (typeof portfolioTabs)[number];

export type IconName =
  | "academy"
  | "book"
  | "calendar"
  | "building"
  | "checkbook"
  | "cap"
  | "person"
  | "status"
  | "trophy"
  | "medal"
  | "code"
  | "file"
  | "folder"
  | "spark";

export type OguInfoRow = {
  icon: IconName;
  label: string;
  value: string;
};

export type EducationEntry = {
  accent: "pink" | "green";
  icon: IconName;
  level: string;
  institution: string;
  graduationYear: string;
};

export type AchievementRecord = {
  icon: IconName;
  title: string;
  level: string;
  participation: string;
  projectName: string;
  eventName: string;
  organizer: string;
  placeAndTime: string;
  documentName: string;
  documentSize: string;
};

export type StudentListItem = {
  id: string;
  fullName: string;
  letter: string;
  branch: string;
  faculty: string;
  graduationYear: string;
  directionGroup: string;
  specialty: string;
  studyForm: string;
  studyStatus: string;
  hasAchievements: boolean;
  achievementCount: number;
  activityType: string;
  achievementType: string;
  outputMode: string;
};

export type StudentProfile = {
  id: string;
  fullName: string;
  oguInfoRows: OguInfoRow[];
  educationEntries: EducationEntry[];
  achievementRecords: AchievementRecord[];
};

export type StudentFiltersCatalog = {
  branches: string[];
  faculties: string[];
  graduationYears: string[];
  directionGroups: string[];
  specialties: string[];
  studyForms: string[];
  studyStatuses: string[];
  activityTypes: string[];
  achievementTypes: string[];
  outputModes: string[];
};

export type StudentListQuery = {
  page: number;
  pageSize: number;
  letter: string;
  branch: string;
  faculty: string;
  graduationYear: string;
  directionGroup: string;
  specialty: string;
  studyForm: string;
  studyStatus: string;
  hasAchievementsOnly: boolean;
  activityType: string;
  achievementType: string;
  outputMode: string;
};

export type StudentListResponse = {
  items: StudentListItem[];
  totalItems: number;
  totalPages: number;
  page: number;
  pageSize: number;
};

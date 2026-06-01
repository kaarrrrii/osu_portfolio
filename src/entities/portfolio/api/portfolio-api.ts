import {
  getMockStudentsDb,
  getStudentFiltersCatalog,
  toStudentProfile,
} from "@/src/entities/portfolio/model/mock-database";
import type {
  StudentFiltersCatalog,
  StudentListQuery,
  StudentListResponse,
  StudentProfile,
} from "@/src/entities/portfolio/model/types";

const API_DELAY_MS = 180;

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function compareByOutputMode(aScore: number, bScore: number, outputMode: string) {
  if (outputMode === "по количеству достижений") {
    return bScore - aScore;
  }

  return 0;
}

export async function fetchStudentFiltersCatalog(): Promise<StudentFiltersCatalog> {
  await sleep(API_DELAY_MS);
  return getStudentFiltersCatalog();
}

export async function fetchStudents(query: StudentListQuery): Promise<StudentListResponse> {
  await sleep(API_DELAY_MS);

  const students = getMockStudentsDb();
  const {
    page,
    pageSize,
    letter,
    branch,
    faculty,
    graduationYear,
    directionGroup,
    specialty,
    studyForm,
    studyStatus,
    hasAchievementsOnly,
    activityType,
    achievementType,
    outputMode,
  } = query;

  const filtered = students
    .filter((student) => (letter ? student.letter === letter : true))
    .filter((student) => (branch ? student.branch === branch : true))
    .filter((student) => (faculty ? student.faculty === faculty : true))
    .filter((student) => (graduationYear ? student.graduationYear === graduationYear : true))
    .filter((student) => (directionGroup ? student.directionGroup === directionGroup : true))
    .filter((student) => (specialty ? student.specialty === specialty : true))
    .filter((student) => (studyForm ? student.studyForm === studyForm : true))
    .filter((student) => (studyStatus ? student.studyStatus === studyStatus : true))
    .filter((student) => (activityType ? student.activityType === activityType : true))
    .filter((student) => (achievementType ? student.achievementType === achievementType : true))
    .filter((student) => (hasAchievementsOnly ? student.hasAchievements : true))
    .sort((a, b) => {
      if (outputMode === "по дате добавления") {
        return b.id.localeCompare(a.id);
      }

      const scoreCompare = compareByOutputMode(
        a.achievementCount,
        b.achievementCount,
        outputMode,
      );

      if (scoreCompare !== 0) {
        return scoreCompare;
      }

      return a.fullName.localeCompare(b.fullName, "ru");
    });

  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const normalizedPage = Math.min(Math.max(page, 1), totalPages);
  const startIndex = (normalizedPage - 1) * pageSize;
  const items = filtered.slice(startIndex, startIndex + pageSize);

  return {
    items,
    totalItems,
    totalPages,
    page: normalizedPage,
    pageSize,
  };
}

export async function fetchStudentProfile(studentId: string): Promise<StudentProfile | null> {
  await sleep(API_DELAY_MS);

  const student = getMockStudentsDb().find((item) => item.id === studentId);
  if (!student) {
    return null;
  }

  return toStudentProfile(student);
}

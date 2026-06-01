import type { StudentListQuery } from "@/src/entities/portfolio/model/types";
import {
  readBooleanParam,
  readPositiveIntParam,
  readStringParam,
  type RawSearchParams,
} from "@/src/shared/lib/routing/query";

export const studentListPageSize = 10;

export function parseStudentListQuery(params: RawSearchParams): StudentListQuery {
  const letterRaw = readStringParam(params, "letter");

  return {
    page: readPositiveIntParam(params, "page", 1),
    pageSize: studentListPageSize,
    letter: letterRaw ? letterRaw.slice(0, 1).toUpperCase() : "",
    branch: readStringParam(params, "branch"),
    faculty: readStringParam(params, "faculty"),
    graduationYear: readStringParam(params, "graduationYear"),
    directionGroup: readStringParam(params, "directionGroup"),
    specialty: readStringParam(params, "specialty"),
    studyForm: readStringParam(params, "studyForm"),
    studyStatus: readStringParam(params, "studyStatus"),
    hasAchievementsOnly: readBooleanParam(params, "hasAchievementsOnly"),
    activityType: readStringParam(params, "activityType"),
    achievementType: readStringParam(params, "achievementType"),
    outputMode: readStringParam(params, "outputMode"),
  };
}

export function parseSelectedStudentId(params: RawSearchParams): string {
  return readStringParam(params, "studentId");
}

export function asQueryState(query: StudentListQuery, studentId = "") {
  return {
    page: query.page,
    letter: query.letter,
    branch: query.branch,
    faculty: query.faculty,
    graduationYear: query.graduationYear,
    directionGroup: query.directionGroup,
    specialty: query.specialty,
    studyForm: query.studyForm,
    studyStatus: query.studyStatus,
    hasAchievementsOnly: query.hasAchievementsOnly,
    activityType: query.activityType,
    achievementType: query.achievementType,
    outputMode: query.outputMode,
    studentId,
  };
}

import Link from "next/link";
import {
  fetchStudentFiltersCatalog,
  fetchStudentProfile,
  fetchStudents,
} from "@/src/entities/portfolio/api";
import {
  asQueryState,
  parseSelectedStudentId,
  parseStudentListQuery,
} from "@/src/features/student-list/model/student-list-query";
import { AlphabetFilter } from "@/src/features/student-list/ui/alphabet-filter";
import { StudentFiltersForm } from "@/src/features/student-list/ui/student-filters-form";
import { StudentsPagination } from "@/src/features/student-list/ui/students-pagination";
import { buildHref, type RawSearchParams } from "@/src/shared/lib/routing/query";
import { ChevronRightIcon, UserCircleIcon } from "@/src/shared/ui/icons";
import { PageShell } from "@/src/widgets/page-shell/page-shell";

type Props = {
  searchParams: RawSearchParams;
};

export async function StudentListPage({ searchParams }: Props) {
  const query = parseStudentListQuery(searchParams);
  const selectedStudentId = parseSelectedStudentId(searchParams);
  const selectedStudentPromise = selectedStudentId
    ? fetchStudentProfile(selectedStudentId)
    : Promise.resolve(null);

  const [catalog, studentsPage, selectedStudent] = await Promise.all([
    fetchStudentFiltersCatalog(),
    fetchStudents(query),
    selectedStudentPromise,
  ]);

  const validatedStudentId = selectedStudent?.id ?? "";
  const queryState = asQueryState({ ...query, page: studentsPage.page }, validatedStudentId);

  return (
    <PageShell activeSection="home" selectedStudentId={validatedStudentId}>
      <section className="students-layout">
        <StudentFiltersForm
          query={{ ...query, page: studentsPage.page }}
          catalog={catalog}
          selectedStudentId={validatedStudentId}
        />

        <section className="students-content">
          <header className="students-head">
            <h1>
              Обучающиеся <span>{studentsPage.totalItems} человек</span>
            </h1>

            <AlphabetFilter activeLetter={query.letter} state={queryState} />

            <StudentsPagination
              page={studentsPage.page}
              totalPages={studentsPage.totalPages}
              state={queryState}
            />
          </header>

          <ul className="card students-list">
            {studentsPage.items.length === 0 ? (
              <li className="students-empty">
                <p>По заданным фильтрам студенты не найдены.</p>
                <p>Измените параметры поиска и попробуйте снова.</p>
              </li>
            ) : null}

            {studentsPage.items.map((student) => (
              <li key={student.id}>
                <Link
                  href={buildHref(`/portfolio/ogu`, { studentId: student.id })}
                  className="student-row"
                >
                  <UserCircleIcon className="student-avatar" />
                  <span>{student.fullName}</span>
                  <small>
                    {student.faculty}, {student.graduationYear}
                  </small>
                  <ChevronRightIcon className="student-arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </section>
    </PageShell>
  );
}

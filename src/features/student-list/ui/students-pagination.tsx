import Link from "next/link";
import { buildPageWindow } from "@/src/features/student-list/model/pagination";
import { buildHref } from "@/src/shared/lib/routing/query";

type QueryState = Record<string, string | number | boolean | null | undefined>;

type Props = {
  page: number;
  totalPages: number;
  state: QueryState;
};

function PageButton({
  page,
  currentPage,
  state,
}: {
  page: number;
  currentPage: number;
  state: QueryState;
}) {
  const isActive = page === currentPage;

  return (
    <Link
      href={buildHref("/", { ...state, page })}
      className={isActive ? "page-control is-active" : "page-control"}
      aria-current={isActive ? "page" : undefined}
    >
      {page}
    </Link>
  );
}

export function StudentsPagination({ page, totalPages, state }: Props) {
  const pageWindow = buildPageWindow(page, totalPages);
  const prevPage = Math.max(1, page - 1);
  const nextPage = Math.min(totalPages, page + 1);

  return (
    <div className="students-pagination">
      {page > 1 ? (
        <Link href={buildHref("/", { ...state, page: prevPage })} className="button button-ghost">
          Назад
        </Link>
      ) : (
        <span className="button button-ghost is-disabled">Назад</span>
      )}

      <p>
        Страница {page} из {totalPages}
      </p>

      {page < totalPages ? (
        <Link
          href={buildHref("/", { ...state, page: nextPage })}
          className="button button-primary button-small"
        >
          Дальше
        </Link>
      ) : (
        <span className="button button-primary button-small is-disabled">Дальше</span>
      )}

      <div className="page-window" aria-label="Навигация по страницам">
        {pageWindow.map((value) => (
          <PageButton key={value} page={value} currentPage={page} state={state} />
        ))}
      </div>
    </div>
  );
}

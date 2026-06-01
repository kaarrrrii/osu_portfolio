import Link from "next/link";
import { alphabetLetters } from "@/src/entities/portfolio/model/data";
import { buildHref } from "@/src/shared/lib/routing/query";

type QueryState = Record<string, string | number | boolean | null | undefined>;

type Props = {
  activeLetter: string;
  state: QueryState;
};

export function AlphabetFilter({ activeLetter, state }: Props) {
  return (
    <div className="students-alphabet">
      <Link
        href={buildHref("/", { ...state, letter: "", page: 1 })}
        className={activeLetter ? "alphabet-link" : "alphabet-link is-active"}
      >
        Все
      </Link>

      {alphabetLetters.map((letter) => (
        <Link
          key={letter}
          href={buildHref("/", { ...state, letter, page: 1 })}
          className={activeLetter === letter ? "alphabet-link is-active" : "alphabet-link"}
        >
          {letter}
        </Link>
      ))}
    </div>
  );
}

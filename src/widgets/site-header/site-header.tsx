import Image from "next/image";
import Link from "next/link";
import { cn } from "@/src/shared/lib/cn";
import { buildHref } from "@/src/shared/lib/routing/query";

type Props = {
  activeSection: "home" | "portfolio";
  selectedStudentId?: string;
};

export function SiteHeader({ activeSection, selectedStudentId = "" }: Props) {
  const portfolioEnabled = Boolean(selectedStudentId);

  return (
    <header className="site-header">
      <div className="brand-block">
        <p className="brand-title">
          <span>Портфолио</span>
          <span>обучающегося</span>
        </p>
      </div>

      <nav className="main-nav" aria-label="Основная навигация">
        <Link
          className={cn("main-nav-link", activeSection === "home" && "is-active")}
          href={buildHref("/", selectedStudentId ? { studentId: selectedStudentId } : {})}
        >
          Главная
        </Link>

        {portfolioEnabled ? (
          <Link
            className={cn("main-nav-link", activeSection === "portfolio" && "is-active")}
            href={buildHref("/portfolio/ogu", { studentId: selectedStudentId })}
          >
            Портфолио
          </Link>
        ) : (
          <span
            className="main-nav-link is-disabled"
            aria-disabled="true"
            title="Сначала выберите студента"
          >
            Портфолио
          </span>
        )}
      </nav>

      <div className="university-block">
        <Image
          className="university-logo"
          src="/osu_logo.png"
          alt="Логотип ОГУ"
          width={32}
          height={68}
          priority
        />
        <p className="university-title">
          <span>Оренбургский государственный</span>
          <span>УНИВЕРСИТЕТ</span>
          <span>имени В.А. Бондаренко</span>
        </p>
      </div>
    </header>
  );
}

import Link from "next/link";
import { profileTabLabels } from "@/src/entities/portfolio/model/data";
import { portfolioTabs, type PortfolioTab } from "@/src/entities/portfolio/model/types";
import { cn } from "@/src/shared/lib/cn";
import { buildHref } from "@/src/shared/lib/routing/query";

type Props = {
  activeTab: PortfolioTab;
  studentId: string;
};

export function ProfileTabs({ activeTab, studentId }: Props) {
  return (
    <div className="profile-tabs" role="tablist" aria-label="Разделы портфолио">
      {portfolioTabs.map((tab) => {
        const isActive = tab === activeTab;

        return (
          <Link
            key={tab}
            href={buildHref(`/portfolio/${tab}`, { studentId })}
            className={cn(
              "profile-tab",
              isActive && "is-active",
              tab === "education" && isActive && "is-education",
            )}
            role="tab"
            aria-selected={isActive}
          >
            {profileTabLabels[tab]}
          </Link>
        );
      })}
    </div>
  );
}

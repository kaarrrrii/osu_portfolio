import type { ReactNode } from "react";
import { DecorativeLayer } from "@/src/shared/ui/decorative-layer";
import { SiteFooter } from "@/src/widgets/site-footer/site-footer";
import { SiteHeader } from "@/src/widgets/site-header/site-header";

type Props = {
  children: ReactNode;
  activeSection: "home" | "portfolio";
  selectedStudentId?: string;
};

export function PageShell({ children, activeSection, selectedStudentId = "" }: Props) {
  return (
    <div className="page-root">
      <div className="page-frame">
        <DecorativeLayer />
        <SiteHeader activeSection={activeSection} selectedStudentId={selectedStudentId} />
        <main className="page-main">
          <div className="page-content">{children}</div>
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}

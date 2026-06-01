import { notFound, redirect } from "next/navigation";
import { fetchStudentProfile } from "@/src/entities/portfolio/api";
import { portfolioTabs, type PortfolioTab } from "@/src/entities/portfolio/model/types";
import { readStringParam, type RawSearchParams } from "@/src/shared/lib/routing/query";
import { PortfolioProfilePage } from "@/src/widgets/portfolio/portfolio-profile-page";

type Props = {
  params: Promise<{ tab: string }>;
  searchParams: Promise<RawSearchParams>;
};

const knownTabs = new Set<PortfolioTab>(portfolioTabs);

export default async function PortfolioTabPage({ params, searchParams }: Props) {
  const [{ tab }, rawSearchParams] = await Promise.all([params, searchParams]);

  if (!knownTabs.has(tab as PortfolioTab)) {
    notFound();
  }

  const studentId = readStringParam(rawSearchParams, "studentId");
  if (!studentId) {
    redirect("/");
  }

  const student = await fetchStudentProfile(studentId);
  if (!student) {
    notFound();
  }

  return <PortfolioProfilePage tab={tab as PortfolioTab} student={student} />;
}

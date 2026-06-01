import { redirect } from "next/navigation";
import { readStringParam, type RawSearchParams } from "@/src/shared/lib/routing/query";

type Props = {
  searchParams: Promise<RawSearchParams>;
};

export default async function PortfolioPage({ searchParams }: Props) {
  const params = await searchParams;
  const studentId = readStringParam(params, "studentId");

  if (!studentId) {
    redirect("/");
  }

  redirect(`/portfolio/ogu?studentId=${encodeURIComponent(studentId)}`);
}

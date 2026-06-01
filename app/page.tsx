import type { RawSearchParams } from "@/src/shared/lib/routing/query";
import { StudentListPage } from "@/src/widgets/student-list/student-list-page";

type Props = {
  searchParams: Promise<RawSearchParams>;
};

export default async function HomePage({ searchParams }: Props) {
  const params = await searchParams;
  return <StudentListPage searchParams={params} />;
}

import { DashboardClient } from "@/components/dashboard-client";
import { requireUser } from "@/lib/auth";

export const metadata = { title: "Dashboard" };

type DashboardSearchParams = { new?: string; welcome?: string; newAt?: string };

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<DashboardSearchParams>;
}) {
  const user = await requireUser();
  const params = await searchParams;

  return (
    <DashboardClient
      user={user}
      openNew={params.new === "1"}
      openWelcome={params.welcome === "1"}
      /* A per-click key, so opening the modal again always mounts a fresh one.
         Without it the client component is reused between navigations and its
         `useState(openNew)` initial value is only read once. */
      openNewKey={params.newAt ?? null}
    />
  );
}

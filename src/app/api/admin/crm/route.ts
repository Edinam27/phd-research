import { count, desc, sql } from "drizzle-orm";

import { db } from "@/db";
import { users } from "@/db/schema";
import { fail, ok, toErrorResponse } from "@/lib/api";
import { requireAdmin } from "@/lib/access";
import { getCurrentUser, isAdministrator } from "@/lib/auth";

export const runtime = "nodejs";

export type CrmAccount = {
  id: string;
  name: string;
  email: string;
  institution: string | null;
  discipline: string | null;
  academicRole: string | null;
  isAdmin: boolean;
  createdAt: string;
};

export type CrmSeriesPoint = { day: string; count: number };

/**
 * The lightweight CRM feed: every account plus the live sign-up pulse. Kept
 * small on purpose — the CRM tab polls it every few seconds, so it must not
 * drag the whole studio economy with it the way /api/admin/overview does.
 */
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return fail("Sign in to continue.", 401);
    requireAdmin(user);

    const [pulse, series, accounts] = await Promise.all([
      db
        .select({
          total: count(),
          today: sql<number>`count(*) filter (where ${users.createdAt} >= date_trunc('day', now()))`,
          thisWeek: sql<number>`count(*) filter (where ${users.createdAt} >= now() - interval '7 days')`,
          prevWeek: sql<number>`count(*) filter (where ${users.createdAt} >= now() - interval '14 days' and ${users.createdAt} < now() - interval '7 days')`,
          thisMonth: sql<number>`count(*) filter (where ${users.createdAt} >= date_trunc('month', now()))`,
        })
        .from(users),
      db
        .select({
          day: sql<string>`to_char(date_trunc('day', ${users.createdAt}), 'YYYY-MM-DD')`,
          count: count(),
        })
        .from(users)
        .where(sql`${users.createdAt} >= date_trunc('day', now()) - interval '13 days'`)
        .groupBy(sql`date_trunc('day', ${users.createdAt})`)
        .orderBy(sql`date_trunc('day', ${users.createdAt})`),
      db
        .select({
          id: users.id,
          name: users.name,
          email: users.email,
          institution: users.institution,
          discipline: users.discipline,
          academicRole: users.academicRole,
          isAdmin: users.isAdmin,
          createdAt: users.createdAt,
        })
        .from(users)
        .orderBy(desc(users.createdAt)),
    ]);

    const row = pulse[0];

    return ok({
      generatedAt: new Date().toISOString(),
      signups: {
        total: Number(row?.total ?? 0),
        today: Number(row?.today ?? 0),
        thisWeek: Number(row?.thisWeek ?? 0),
        prevWeek: Number(row?.prevWeek ?? 0),
        thisMonth: Number(row?.thisMonth ?? 0),
      },
      series: series.map((point) => ({ day: point.day, count: Number(point.count) })),
      accounts: accounts.map((account) => ({
        ...account,
        isAdmin: isAdministrator(account),
        createdAt: account.createdAt.toISOString(),
      })),
    });
  } catch (error) {
    return toErrorResponse(error);
  }
}

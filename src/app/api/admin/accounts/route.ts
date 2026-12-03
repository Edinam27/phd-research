import { eq } from "drizzle-orm";
import { z } from "zod";

import { db } from "@/db";
import { users } from "@/db/schema";
import { fail, ok, readJson, toErrorResponse } from "@/lib/api";
import { requireAdmin } from "@/lib/access";
import { getCurrentUser, hashPassword, normalizeEmail, validatePasswordStrength } from "@/lib/auth";
import { STARTER_GRANT_TOKENS, grantTokens } from "@/lib/tokens";

export const runtime = "nodejs";

const createAccountSchema = z.object({
  name: z.string().trim().min(2, "Give the account a name.").max(120),
  email: z.string().trim().toLowerCase().email("Enter a valid email address."),
  password: z.string().min(8, "Use at least 8 characters.").max(200),
  institution: z.string().trim().max(180).optional(),
  discipline: z.string().trim().max(180).optional(),
  academicRole: z.string().trim().max(80).optional(),
});

/**
 * An administrator opens an account for someone — the same shape public
 * registration produces (hashed password, starter token grant), but no
 * session is created, so the administrator stays signed in.
 */
export async function POST(request: Request) {
  try {
    const admin = await getCurrentUser();
    if (!admin) return fail("Sign in to continue.", 401);
    requireAdmin(admin);

    const body = createAccountSchema.parse(await readJson(request));
    const email = normalizeEmail(body.email);

    const problem = validatePasswordStrength(body.password);
    if (problem) return fail(problem, 422);

    const existing = await db.select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1);
    if (existing.length > 0) {
      return fail("An account with that email already exists.", 409);
    }

    const inserted = await db
      .insert(users)
      .values({
        email,
        name: body.name,
        passwordHash: await hashPassword(body.password),
        institution: body.institution ?? null,
        discipline: body.discipline ?? null,
        academicRole: body.academicRole ?? "PhD Candidate",
      })
      .returning({ id: users.id, name: users.name, email: users.email, createdAt: users.createdAt });

    const account = inserted[0];
    await grantTokens({
      userId: account.id,
      tokens: STARTER_GRANT_TOKENS,
      kind: "starter-grant",
      note: `Starter grant — account opened by ${admin.name}`,
    });

    return ok(
      {
        account: { ...account, createdAt: account.createdAt.toISOString() },
        starterTokens: STARTER_GRANT_TOKENS,
      },
      201,
    );
  } catch (error) {
    return toErrorResponse(error);
  }
}

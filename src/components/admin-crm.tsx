"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { UserPlus } from "lucide-react";

import { Modal } from "@/components/modal";
import {
  Alert,
  Badge,
  Button,
  Card,
  CardHeader,
  EmptyState,
  Field,
  Input,
  Spinner,
  Stat,
} from "@/components/ui";
import { ApiError, getJson, postJson } from "@/lib/client";
import { cn } from "@/lib/utils";

/** How often the CRM refreshes its sign-up pulse, in milliseconds. */
const REFRESH_MS = 15_000;
/** How many recent sign-ups the "just joined" list shows. */
const RECENT_LIMIT = 8;

type CrmAccount = {
  id: string;
  name: string;
  email: string;
  institution: string | null;
  discipline: string | null;
  academicRole: string | null;
  isAdmin: boolean;
  createdAt: string;
};

type CrmFeed = {
  generatedAt: string;
  signups: {
    total: number;
    today: number;
    thisWeek: number;
    prevWeek: number;
    thisMonth: number;
  };
  series: { day: string; count: number }[];
  accounts: CrmAccount[];
};

const numberFormat = new Intl.NumberFormat("en-US");

function timeAgo(value: string): string {
  const seconds = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 1000));
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hr ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} day${days === 1 ? "" : "s"} ago`;
  return new Date(value).toLocaleDateString(undefined, { day: "numeric", month: "short" });
}

function joinedOn(value: string): string {
  return new Date(value).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

/** Generates a passable password for accounts opened on someone's behalf. */
function generatedPassword(): string {
  const alphabet = "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const pick = (count: number): string =>
    Array.from({ length: count }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join("");
  return `${pick(5)}-${pick(5)}-${pick(4)}`;
}

/**
 * A lightweight CRM for the studio owner: the live sign-up pulse, a 14-day
 * sign-up chart, the newest accounts and a form for opening an account on
 * someone's behalf. Polls every REFRESH_MS, so the numbers stay current
 * without a manual reload.
 */
export function AdminCrmView() {
  const [feed, setFeed] = useState<CrmFeed | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const pulseRef = useRef<number | null>(null);

  const load = useCallback(async () => {
    try {
      setFeed(await getJson<CrmFeed>("/api/admin/crm"));
      setError(null);
    } catch (thrown) {
      setError(thrown instanceof ApiError ? thrown.message : "Could not load the CRM feed.");
    }
  }, []);

  useEffect(() => {
    void load();
    pulseRef.current = window.setInterval(() => void load(), REFRESH_MS);
    return () => {
      if (pulseRef.current !== null) window.clearInterval(pulseRef.current);
    };
  }, [load]);

  const created = async (message: string) => {
    setFormOpen(false);
    setNotice(message);
    await load();
  };

  const accounts = feed
    ? feed.accounts.filter((account) => {
        const needle = query.trim().toLowerCase();
        if (!needle) return true;
        return (
          account.name.toLowerCase().includes(needle) ||
          account.email.toLowerCase().includes(needle) ||
          (account.institution ?? "").toLowerCase().includes(needle) ||
          (account.discipline ?? "").toLowerCase().includes(needle)
        );
      })
    : [];

  const recent = feed?.accounts.slice(0, RECENT_LIMIT) ?? [];
  const peak = Math.max(1, ...(feed?.series.map((point) => point.count) ?? [1]));
  const weeklyDelta = feed ? feed.signups.thisWeek - feed.signups.prevWeek : 0;

  return (
    <>
      {error && !feed ? (
        <Alert
          tone="bad"
          title="Could not load the CRM feed"
          action={
            <Button size="sm" onClick={() => void load()}>
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      ) : !feed ? (
        <Card>
          <div className="flex items-center justify-center gap-2 px-5 py-16 text-[13px] text-muted">
            <Spinner className="size-4" /> Reading the studio&apos;s people…
          </div>
        </Card>
      ) : (
        <>
          {notice ? (
            <Alert tone="good" title="Account ready" className="mb-4">
              {notice}
            </Alert>
          ) : null}

          {/* Live sign-up pulse */}
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-good opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-good" />
              </span>
              Live · refreshes every 15s
            </span>
            <span className="font-mono text-[10.5px] text-muted">
              Read at {new Date(feed.generatedAt).toLocaleTimeString()}
            </span>
          </div>

          <div className="mt-2 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Stat label="Sign-ups today" value={numberFormat.format(feed.signups.today)} sub={`${numberFormat.format(feed.signups.total)} accounts all time`} tone={feed.signups.today > 0 ? "good" : "neutral"} />
            <Stat label="Last 7 days" value={numberFormat.format(feed.signups.thisWeek)} sub={weeklyDelta === 0 ? "flat vs previous week" : `${weeklyDelta > 0 ? "+" : ""}${weeklyDelta} vs previous week`} tone={weeklyDelta > 0 ? "good" : weeklyDelta < 0 ? "warn" : "neutral"} />
            <Stat label="This month" value={numberFormat.format(feed.signups.thisMonth)} sub="Since the 1st" />
            <Stat label="Total accounts" value={numberFormat.format(feed.signups.total)} sub={`${feed.accounts.filter((account) => account.isAdmin).length} admin`} />
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
            {/* 14-day chart + account directory */}
            <Card>
              <CardHeader
                eyebrow="Sign-ups"
                title="Last 14 days"
                description="Accounts created per day."
              />
              <div className="flex h-28 items-end gap-1.5 px-5 py-4">
                {feed.series.length === 0 ? (
                  <p className="text-[13px] text-muted">No sign-ups in the window yet.</p>
                ) : (
                  feed.series.map((point) => (
                    <div key={point.day} className="group flex min-w-0 flex-1 flex-col items-center gap-1">
                      <span
                        className="w-full rounded-t-sm bg-accent/80 transition-colors group-hover:bg-accent"
                        style={{ height: `${Math.max(6, (point.count / peak) * 84)}px` }}
                        title={`${point.day}: ${point.count}`}
                      />
                      <span className="font-mono text-[9px] text-muted">{point.day.slice(8)}</span>
                    </div>
                  ))
                )}
              </div>

              <div className="border-t border-line px-5 py-3">
                <div className="flex flex-wrap items-center gap-3">
                  <Input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search people by name, email, institution or discipline"
                    className="h-8 min-w-[220px] flex-1 text-[13px]"
                    aria-label="Search accounts"
                  />
                  <Button size="sm" variant="primary" onClick={() => setFormOpen(true)}>
                    <UserPlus className="size-3.5" />
                    Create account
                  </Button>
                </div>
              </div>

              <div className="scroll-thin overflow-x-auto border-t border-line">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-line text-left">
                      <th className="px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">Person</th>
                      <th className="px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">Institution</th>
                      <th className="px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">Role</th>
                      <th className="px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">Joined</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {accounts.map((account) => (
                      <tr key={account.id}>
                        <td className="px-4 py-3 align-top text-[13px] text-ink-2">
                          <span className="block font-medium text-ink">{account.name}</span>
                          <span className="font-mono text-[11.5px] text-muted">{account.email}</span>
                        </td>
                        <td className="px-4 py-3 align-top text-[13px] text-ink-2">
                          {account.institution ?? "—"}
                          {account.discipline ? (
                            <span className="block text-[11.5px] text-muted">{account.discipline}</span>
                          ) : null}
                        </td>
                        <td className="px-4 py-3 align-top">
                          <span className="flex flex-wrap items-center gap-1.5">
                            {account.isAdmin ? <Badge tone="accent">admin</Badge> : null}
                            <Badge>{account.academicRole ?? "Researcher"}</Badge>
                          </span>
                        </td>
                        <td className="px-4 py-3 align-top text-[12.5px] text-muted">
                          {joinedOn(account.createdAt)}
                          <span className="block font-mono text-[11px]">{timeAgo(account.createdAt)}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {accounts.length === 0 ? (
                  <p className="px-5 py-6 text-[13px] text-muted">No accounts match that search.</p>
                ) : null}
              </div>
            </Card>

            {/* Newest sign-ups */}
            <Card className="h-fit">
              <CardHeader eyebrow="Just joined" title="Newest accounts" />
              {recent.length === 0 ? (
                <EmptyState icon={<UserPlus className="size-6" />} title="No accounts yet" />
              ) : (
                <ul className="divide-y divide-line">
                  {recent.map((account) => (
                    <li key={account.id} className="px-5 py-3">
                      <span className="block text-[13px] font-medium text-ink">{account.name}</span>
                      <span className="block font-mono text-[11.5px] text-muted">{account.email}</span>
                      <span className={cn("mt-1 block font-mono text-[10.5px]", timeAgo(account.createdAt) === "just now" ? "text-good" : "text-muted")}>
                        {timeAgo(account.createdAt)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </div>
        </>
      )}

      <CreateAccountModal open={formOpen} onClose={() => setFormOpen(false)} onCreated={created} />
    </>
  );
}

function CreateAccountModal({
  open,
  onClose,
  onCreated,
}: {
  open: boolean;
  onClose: () => void;
  onCreated: (message: string) => void | Promise<void>;
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: generatedPassword(),
    institution: "",
    discipline: "",
    academicRole: "",
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const result = await postJson<{ account: { name: string; email: string }; starterTokens: number }>(
        "/api/admin/accounts",
        {
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
          institution: form.institution.trim() || undefined,
          discipline: form.discipline.trim() || undefined,
          academicRole: form.academicRole.trim() || undefined,
        },
      );
      await onCreated(
        `${result.account.name} (${result.account.email}) is ready to sign in — share the password privately. Starter grant: ${numberFormat.format(result.starterTokens)} tokens.`,
      );
      setForm({ name: "", email: "", password: generatedPassword(), institution: "", discipline: "", academicRole: "" });
    } catch (thrown) {
      setError(thrown instanceof ApiError ? thrown.message : "Could not create the account.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Create an account"
      description="Open an account for someone else. They sign in with the email and password you set here."
    >
      <form onSubmit={submit} className="space-y-4">
        {error ? <Alert tone="bad">{error}</Alert> : null}

        <Field label="Full name" required>
          <Input
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            placeholder="Ama Serwaa"
            required
            minLength={2}
          />
        </Field>

        <Field label="Email" required hint="They sign in with this address.">
          <Input
            type="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            placeholder="ama@university.edu.gh"
            required
          />
        </Field>

        <Field
          label="Password"
          required
          hint="Share it privately and ask them to change it after signing in."
        >
          <div className="flex gap-2">
            <Input
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              required
              minLength={8}
              className="font-mono text-[12.5px]"
            />
            <Button
              type="button"
              size="sm"
              onClick={() => setForm({ ...form, password: generatedPassword() })}
              title="Generate a strong password"
            >
              Generate
            </Button>
          </div>
        </Field>

        <Field label="Institution">
          <Input
            value={form.institution}
            onChange={(event) => setForm({ ...form, institution: event.target.value })}
            placeholder="University of Ghana"
          />
        </Field>

        <Field label="Discipline">
          <Input
            value={form.discipline}
            onChange={(event) => setForm({ ...form, discipline: event.target.value })}
            placeholder="Tourism studies"
          />
        </Field>

        <Field label="Academic role">
          <Input
            value={form.academicRole}
            onChange={(event) => setForm({ ...form, academicRole: event.target.value })}
            placeholder="PhD Candidate"
          />
        </Field>

        <div className="flex items-center justify-end gap-3 border-t border-line pt-4">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={busy}>
            <UserPlus className="size-3.5" />
            Create account
          </Button>
        </div>
      </form>
    </Modal>
  );
}

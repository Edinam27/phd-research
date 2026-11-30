import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Building2, CheckCircle2, MapPin } from "lucide-react";

import { MarketingShell } from "@/components/site/marketing-shell";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/json-ld";
import { GHANA_INSTITUTIONS, getInstitution } from "@/lib/ghana";

type Params = { params: Promise<{ institution: string }> };

export function generateStaticParams() {
  return GHANA_INSTITUTIONS.map((institution) => ({ institution: institution.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { institution: slug } = await params;
  const institution = getInstitution(slug);
  if (!institution) return { title: "University not found" };

  const title = `Research Tools for ${institution.shortName} PhD Students — Kadi Research Studio`;
  const description = `${institution.tagline} Kadi Research Studio gives ${institution.shortName} doctoral candidates an eleven-column evidence matrix, field synthesis, and drafts audited to their department's guideline. 100,000 free tokens on signup.`;

  return {
    title,
    description,
    keywords: institution.keywords,
    alternates: { canonical: `/ghana/${institution.slug}` },
    openGraph: {
      title,
      description: institution.tagline,
      url: `/ghana/${institution.slug}`,
      type: "website",
    },
  };
}

export default async function GhanaInstitutionPage({ params }: Params) {
  const { institution: slug } = await params;
  const institution = getInstitution(slug);
  if (!institution) notFound();

  const others = GHANA_INSTITUTIONS.filter((candidate) => candidate.slug !== institution.slug);

  return (
    <MarketingShell>
      <FaqJsonLd faqs={institution.faqs} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Ghana", path: "/ghana" },
          { name: institution.shortName, path: `/ghana/${institution.slug}` },
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="grid-paper pointer-events-none absolute inset-0 opacity-[0.35]" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:py-20">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-ink">
            <Link href="/ghana" className="inline-flex items-center gap-1.5 transition-colors hover:text-accent">
              <ArrowLeft className="size-3.5" /> Ghana
            </Link>
            <span className="mx-2 text-muted">/</span>
            {institution.shortName}
          </p>
          <h1 className="mt-5 font-serif text-[2.4rem] font-semibold leading-[1.1] tracking-tight text-ink sm:text-[2.9rem]">
            Research tools for {institution.shortName} PhD students
          </h1>
          <p className="mt-4 flex items-center gap-2 text-[14px] text-muted">
            <MapPin className="size-4" />
            {institution.name} · {institution.city}, {institution.region} Region · Est. {institution.established}
          </p>
          <p className="mt-6 max-w-2xl text-[16.5px] leading-relaxed text-ink-2">{institution.tagline} Kadi Research
            Studio gives {institution.shortName} doctoral candidates an eleven-column evidence matrix, field synthesis,
            and drafts audited to their department&apos;s guideline — with 100,000 free tokens to start.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/register"
              className="group inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-accent-2"
            >
              Start free — 100k tokens
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/ghana"
              className="inline-flex items-center rounded-md border border-line-2 bg-card px-6 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:border-accent/40"
            >
              All Ghanaian universities
            </Link>
          </div>
        </div>
      </section>

      {/* About the institution */}
      <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-md bg-accent-soft text-accent-ink">
            <Building2 className="size-5" />
          </span>
          <h2 className="font-serif text-[1.6rem] font-semibold tracking-tight text-ink">
            {institution.shortName} at a glance
          </h2>
        </div>
        <p className="mt-6 text-[16px] leading-[1.75] text-ink-2">{institution.about}</p>

        <h3 className="mt-10 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent-ink">
          Research strengths
        </h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {institution.strengths.map((strength) => (
            <li key={strength} className="flex items-start gap-2.5 text-[14px] text-ink-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
              {strength}
            </li>
          ))}
        </ul>

        <h2 className="mt-14 font-serif text-[1.6rem] font-semibold tracking-tight text-ink">
          How Kadi fits the {institution.shortName} thesis journey
        </h2>
        <p className="mt-6 text-[16px] leading-[1.75] text-ink-2">{institution.howKadiHelps}</p>

        <ul className="mt-8 space-y-3">
          {[
            "Eleven-column evidence matrix with the columns your supervisor expects",
            "Synthesis built only from articles you actually reviewed",
            "Drafts and audits against your department's guideline document",
            "100,000 free tokens, then prepaid packs in cedis — no subscription",
          ].map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-[14px] text-ink-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
              {point}
            </li>
          ))}
        </ul>

        {/* Other universities — cross-linking between spokes */}
        <div className="mt-16 rounded-xl border border-line bg-card p-6">
          <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent-ink">
            Other Ghanaian universities
          </h3>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={`/ghana/${other.slug}`}
                className="rounded-md border border-line-2 bg-card px-3.5 py-2 text-[12.5px] font-medium text-ink-2 transition-colors hover:border-accent/40 hover:text-ink"
              >
                {other.shortName}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Per-institution FAQs */}
      <section className="mx-auto max-w-3xl px-5 pb-20 sm:px-8">
        <h2 className="font-serif text-[1.6rem] font-semibold tracking-tight text-ink">
          {institution.shortName} — common questions
        </h2>
        <div className="mt-6">
          <FaqAccordion faqs={institution.faqs.map((faq) => ({ ...faq, group: institution.shortName }))} />
        </div>
      </section>
    </MarketingShell>
  );
}

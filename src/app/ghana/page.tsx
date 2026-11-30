import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, MapPin, ShieldCheck, Smartphone, Zap } from "lucide-react";

import { MarketingShell } from "@/components/site/marketing-shell";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { FaqJsonLd } from "@/components/seo/json-ld";
import { GHANA_HUB_FAQS, GHANA_INSTITUTIONS } from "@/lib/ghana";
import { SITE_KEYWORDS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Research Tools for PhD Students in Ghana — Kadi Research Studio",
  description:
    "Kadi Research Studio is a literature review workspace built for Ghanaian universities. Turn your journal PDFs into an eleven-column evidence matrix, synthesise the field, and draft to your department's guideline. Pay in cedis with mobile money. 100,000 free tokens on signup.",
  keywords: [
    "research tools in Ghana",
    "PhD research tools Ghana",
    "thesis writing software Ghana",
    "literature review software Ghana",
    "academic research software Ghana",
    "research apps for students in Ghana",
    "PhD support Ghana",
    "University of Ghana PhD tools",
    "KNUST thesis software",
    ...SITE_KEYWORDS,
  ],
  alternates: { canonical: "/ghana" },
  openGraph: {
    title: "Research Tools for PhD Students in Ghana — Kadi Research Studio",
    description:
      "The literature review workspace for Ghanaian doctoral researchers. Evidence matrix, synthesis, guideline drafting — pay in cedis with mobile money.",
    url: "/ghana",
    type: "website",
  },
};

const CEDIS_NOTES = [
  {
    icon: Smartphone,
    title: "Mobile money at checkout",
    body: "Payments run through Paystack's Ghana checkout — MTN MoMo, Telecel Cash and cards all work. You buy a token pack when you need it; there is no subscription to cancel.",
  },
  {
    icon: Zap,
    title: "Start with 100,000 free tokens",
    body: "That is roughly a dozen full article reviews before you decide to pay anything. One token is one model token, charged only after the answer arrives.",
  },
  {
    icon: ShieldCheck,
    title: "No subscription, tokens never expire",
    body: "Buy a pack for a thesis season, pause during fieldwork, come back to the same balance. Packs start at $10 (250,000 tokens), converted to cedis at checkout.",
  },
];

const UNIVERSITIES_COPY = [
  "PhD candidature in Ghana runs on a specific rhythm: coursework, a proposal defence, the literature review, data collection, and a viva before a committee that will ask you to defend every row of your review.",
  "Kadi Research Studio is built around that rhythm. Your department's taxonomy becomes the columns of your evidence matrix; your journal or thesis guideline becomes the word budgets and checklists your drafts are audited against.",
  "The tabulating is automated. The judgement stays yours — every claim in your draft traces back to an article you actually read, and anything the models are unsure of is flagged for your eye, not quietly filled in.",
];

export default function GhanaHubPage() {
  return (
    <MarketingShell>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="grid-paper pointer-events-none absolute inset-0 opacity-[0.35]" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-ink">
            Built in Ghana, for Ghanaian universities
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-[2.6rem] font-semibold leading-[1.08] tracking-tight text-ink sm:text-[3.2rem]">
            Research tools for PhD students in <span className="text-accent">Ghana</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-ink-2">
            Kadi Research Studio is a literature review workspace built for the Ghanaian doctorate.
            Upload your journal PDFs, watch them become an eleven-column evidence matrix, synthesise
            the field, and draft to your department&apos;s guideline — then pay as you go in cedis,
            with mobile money.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Link
              href="/register"
              className="group inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-accent-2"
            >
              Start free — 100k tokens
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/how-it-works"
              className="inline-flex items-center rounded-md border border-line-2 bg-card px-6 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:border-accent/40"
            >
              See how it works
            </Link>
          </div>
        </div>
      </section>

      {/* Cedis-first notes */}
      <section className="border-b border-line bg-paper-2/40">
        <div className="mx-auto grid max-w-6xl gap-5 px-5 py-12 sm:px-8 md:grid-cols-3">
          {CEDIS_NOTES.map((note) => (
            <div key={note.title} className="rounded-xl border border-line bg-card p-6">
              <span className="grid size-9 place-items-center rounded-md bg-accent-soft text-accent-ink">
                <note.icon className="size-4.5" />
              </span>
              <h2 className="mt-3.5 text-[14.5px] font-semibold text-ink">{note.title}</h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-2">{note.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Ghana's doctorate is different */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-ink">
              Why Kadi for Ghana
            </p>
            <h2 className="mt-4 font-serif text-[2rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.4rem]">
              The Ghanaian doctorate has its own rhythm
            </h2>
          </div>
          <div className="space-y-6">
            {UNIVERSITIES_COPY.map((copy) => (
              <p key={copy.slice(0, 24)} className="text-[15.5px] leading-relaxed text-ink-2">
                {copy}
              </p>
            ))}
            <ul className="space-y-3 pt-2">
              {[
                "Eleven-column evidence matrix — the layout your supervisor expects",
                "Synthesis from rows you actually reviewed, never model memory",
                "Drafts and audits against your own department's guideline",
                "Mobile money at checkout, no subscription",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-[14px] text-ink-2">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Universities — internal linking to the spoke pages */}
      <section id="universities" className="border-y border-line bg-paper-2/40">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-ink">
              Built for your campus
            </p>
            <h2 className="mt-4 font-serif text-[2rem] font-semibold tracking-tight text-ink sm:text-[2.4rem]">
              How Kadi fits your university&apos;s thesis journey
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-ink-2">
              Every Ghanaian university phrases its thesis requirements differently. These pages show
              how the same workflow — taxonomy, matrix, guideline drafting — fits each institution.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GHANA_INSTITUTIONS.map((institution) => (
              <Link
                key={institution.slug}
                href={`/ghana/${institution.slug}`}
                className="group flex flex-col rounded-xl border border-line bg-card p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_16px_30px_-16px_rgba(15,18,24,0.22)]"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-9 place-items-center rounded-md bg-accent-soft text-accent-ink">
                    <Building2 className="size-4.5" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    Est. {institution.established}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-[1.1rem] font-semibold leading-snug text-ink transition-colors group-hover:text-accent-ink">
                  {institution.name}
                </h3>
                <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-muted">
                  <MapPin className="size-3.5" />
                  {institution.city}, {institution.region} Region
                </p>
                <p className="mt-3 line-clamp-3 text-[13px] leading-relaxed text-ink-2">{institution.about}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-accent-ink">
                  Read the {institution.shortName} page{" "}
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Ghana FAQs */}
      <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <h2 className="font-serif text-[2rem] font-semibold tracking-tight text-ink">
          Ghana — frequently asked questions
        </h2>
        <p className="mt-4 text-[15.5px] leading-relaxed text-ink-2">
          The questions Ghanaian doctoral candidates ask before starting.
        </p>
        <div className="mt-8">
          <FaqAccordion faqs={GHANA_HUB_FAQS.map((faq) => ({ ...faq, group: "Ghana" }))} />
        </div>
      </section>

      {/* Closing band */}
      <section className="bg-ink text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 px-5 py-16 sm:px-8">
          <div>
            <h2 className="font-serif text-[1.8rem] font-semibold tracking-tight sm:text-[2rem]">
              Your viva will ask you to defend every row
            </h2>
            <p className="mt-2 max-w-xl text-[14.5px] text-ink-muted">
              Start with 100,000 free tokens and build your first ten rows today.
            </p>
          </div>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-accent-2"
          >
            Create your workspace <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <FaqJsonLd faqs={GHANA_HUB_FAQS} />
    </MarketingShell>
  );
}

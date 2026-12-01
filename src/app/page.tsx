import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpenCheck,
  CheckCircle2,
  Laptop,
  ShieldCheck,
  Users,
} from "lucide-react";

import { getCurrentUser } from "@/lib/auth";
import { TOKEN_PACKS } from "@/lib/tokens";
import { SITE_DESCRIPTION, SITE_KEYWORDS } from "@/lib/site";
import type { Faq } from "@/lib/faq";
import { FaqJsonLd, SoftwareApplicationJsonLd } from "@/components/seo/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { ProductPreview } from "@/components/site/product-preview";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { HeroReveal, Reveal } from "@/components/site/reveal";
import { Logo } from "@/components/site/logo";

export const metadata: Metadata = {
  title: "Kadi Research — A literature review you can defend",
  description: SITE_DESCRIPTION,
  keywords: [...SITE_KEYWORDS],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Kadi Research — A literature review you can defend",
    description: SITE_DESCRIPTION,
    url: "/",
    type: "website",
  },
};

/** Homepage FAQ — the six questions a first-time visitor asks, with answers drawn from lib/faq. */
const HOME_FAQS: Faq[] = [
  {
    group: "Getting started",
    question: "What do I get when I start free?",
    answer:
      "Every new account starts with 100,000 free tokens — enough to review roughly a dozen full articles. You can try the complete workflow before paying anything, and no card is required to start.",
  },
  {
    group: "Writing & drafting",
    question: "Will Kadi write my thesis for me?",
    answer:
      "No. Kadi drafts sections from the evidence you have reviewed, to your journal's structure and word budgets. The argument, the judgement and the final word stay yours — that is what survives a viva.",
  },
  {
    group: "Writing & drafting",
    question: "How does Kadi handle citations?",
    answer:
      "Every claim is drawn from your own evidence matrix — the articles you actually reviewed. Citations you have not read are flagged for your attention, never invented to fill a gap.",
  },
  {
    group: "Privacy & data",
    question: "Are my PDFs uploaded?",
    answer:
      "No. PDFs are read inside your browser, and only the extracted text you keep is sent for processing — a 6 MB paper becomes roughly 100 KB of text. The binary never leaves your machine.",
  },
  {
    group: "Collaboration",
    question: "Can I work with my supervisor?",
    answer:
      "Yes. Invite your supervisor to a notebook as a viewer or an editor. Your feedback and evidence live in the same notebook, and nothing is shared across studies unless you invite someone in.",
  },
  {
    group: "Pricing & tokens",
    question: "Do I need a subscription or a foreign card?",
    answer:
      "No. Kadi uses prepaid token packs with no recurring fee. Payments are processed by Paystack's Ghana checkout, so you can pay in cedis with MTN MoMo, Telecel Cash or a card. Tokens never expire.",
  },
];

const TRUST_POINTS = [
  { icon: BookOpenCheck, label: "Grounded in your sources" },
  { icon: Laptop, label: "PDFs stay on your device" },
  { icon: Users, label: "Supervisor collaboration" },
  { icon: BadgeCheck, label: "No subscription" },
] as const;

const PROGRESS = [
  {
    from: "Scattered PDFs & spreadsheets",
    title: "Your evidence, organised.",
    body: "Turn each article into a structured row — author, context, theory, method, findings and the gap it leaves. Spend your attention on the research, not copying cells.",
    outcome: "11 review columns per article",
  },
  {
    from: "A pile of summaries, no clear story",
    title: "See the field. Find your gap.",
    body: "Bring reviewed rows together into themes, agreements and contradictions. Build an argument for what your study adds, grounded in your sources.",
    outcome: "Synthesis from your reviewed matrix",
  },
  {
    from: "Drafts that miss the guideline",
    title: "Write with a clear target.",
    body: "Draft to your journal's structure and word budgets, then audit against its checklist. You review the evidence, refine the argument and make the final call.",
    outcome: "Guideline-led drafting & audit",
  },
] as const;

const STAGES = [
  {
    number: "01",
    title: "Bring your documents",
    body: "Add your review taxonomy, publication guideline and first PDF or DOCX.",
  },
  {
    number: "02",
    title: "Build your evidence",
    body: "Review the article rows, then connect themes, methods and gaps.",
  },
  {
    number: "03",
    title: "Draft. Check. Refine.",
    body: "Draft from reviewed sources and audit before you submit. Your judgement stays central.",
  },
] as const;

const JUDGEMENT_POINTS = [
  {
    icon: BookOpenCheck,
    title: "Sources you can return to",
    body: "Work from reviewed article rows. Check claims against the evidence, not a chatbot's confidence.",
  },
  {
    icon: Users,
    title: "A shared view for supervision",
    body: "Invite your supervisor as a viewer or editor. Keep your feedback and evidence in the same notebook.",
  },
  {
    icon: ShieldCheck,
    title: "Your files stay with you",
    body: "PDFs are read in your browser. Only the extracted text you keep is sent for processing.",
  },
] as const;

const PACK_TAGLINES: Record<string, string> = {
  starter: "Best for one chapter",
  research: "Best for a thesis season",
  department: "Best for a lab or faculty",
};

const PACK_FEATURES: Record<string, string[]> = {
  starter: [
    "≈ 15 full article reviews",
    "Section drafting for one manuscript",
    "Guideline audit before submission",
  ],
  research: [
    "A full season of reviews and drafts",
    "Synthesis across your whole matrix",
    "Grounded literature search with citations",
  ],
  department: [
    "Several notebooks in parallel",
    "Supervisors and candidates together",
    "Shared across a research group",
  ],
};

/** The hero wash: paper floods in from the left so the photo reads as atmosphere, not a cut-out. */
const HERO_WASH =
  "linear-gradient(90deg, var(--color-paper) 0%, color-mix(in oklab, var(--color-paper) 93%, transparent) 24%, color-mix(in oklab, var(--color-paper) 35%, transparent) 53%, transparent 72%)";

export default async function HomePage() {
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");

  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <SoftwareApplicationJsonLd
        offers={TOKEN_PACKS.map((pack) => ({ price: pack.priceUsd, description: pack.blurb, name: pack.name }))}
      />
      <FaqJsonLd faqs={[...HOME_FAQS]} />

      {/* -------------------------------------------------------------- */}
      {/* Hero — text left, photo bleeding in from the right edge.        */}
      {/* -------------------------------------------------------------- */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-y-0 right-0 hidden w-[58%] lg:block" aria-hidden>
          <Image
            src="/hero-researcher.jpg"
            alt=""
            fill
            priority
            sizes="58vw"
            className="object-cover object-right"
          />
          <div className="absolute inset-0" style={{ background: HERO_WASH }} />
        </div>

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid items-center gap-12 py-14 lg:grid-cols-2 lg:gap-8 lg:py-24">
            <HeroReveal className="min-w-0">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-ink sm:text-[12px]">
                For PhD candidates &amp; supervisors
              </p>
              <h1 className="mt-5 font-serif text-[2.5rem] font-semibold leading-[1.08] tracking-tight text-ink sm:text-[3.1rem] lg:text-[3.5rem]">
                Kadi Research.
                <br />
                A literature review
                <br />
                you can <em className="font-medium italic text-accent">defend.</em>
              </h1>
              <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-ink-2 sm:text-[17px]">
                From scattered PDFs to organised evidence, a clear research gap and a guideline-led
                draft. Less tabulating. More thinking.
              </p>
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3.5 text-[15px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-accent-2 hover:shadow-md active:scale-[0.98]"
                >
                  Start your review free
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/how-it-works"
                  className="group inline-flex items-center justify-center gap-1.5 rounded-md border border-line-2 bg-card px-6 py-3.5 text-[15px] font-semibold text-ink transition-colors duration-200 hover:border-accent/40 active:scale-[0.98]"
                >
                  Explore the workspace
                  <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
              <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13px] text-muted">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-accent" />
                  <span className="font-medium text-ink-2">100,000 free tokens</span>
                </span>
                <span>No card needed</span>
              </p>
            </HeroReveal>

            {/* Mobile: the photo becomes its own framed block under the copy. */}
            <Reveal index={2} distance={24} className="min-w-0 lg:hidden">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line shadow-[0_24px_50px_-24px_rgba(15,18,24,0.35)]">
                <Image
                  src="/hero-researcher.jpg"
                  alt="A doctoral researcher reviewing articles at her workspace"
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover object-right"
                />
              </div>
            </Reveal>
          </div>

          {/* Trust strip */}
          <Reveal distance={14}>
            <div className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line py-6 md:grid-cols-4">
              {TRUST_POINTS.map((point) => (
                <span key={point.label} className="flex items-center gap-2.5 text-[13px] font-medium text-ink-2">
                  <point.icon className="size-4 shrink-0 text-accent" />
                  {point.label}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------------- */}
      {/* The literature review studio — connected workspace preview.     */}
      {/* -------------------------------------------------------------- */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <Reveal>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-ink">
              The literature review studio
            </p>
            <h2 className="mt-4 font-serif text-[1.9rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.4rem]">
              Not another chat window.
              <br />
              Your whole review, connected.
            </h2>
          </Reveal>
          <Reveal index={1} distance={18}>
            <p className="max-w-md text-[15px] leading-relaxed text-ink-2 lg:ml-auto">
              Your articles become evidence. Your evidence becomes an argument. Your argument
              becomes a draft you can check.
            </p>
          </Reveal>
        </div>

        <Reveal index={2} distance={28}>
          <div className="mt-12 overflow-hidden rounded-2xl border border-line bg-card shadow-[0_24px_50px_-24px_rgba(15,18,24,0.3)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3.5 sm:px-5">
              <div className="flex items-center gap-3">
                <Logo size="sm" />
                <div>
                  <p className="text-[13px] font-semibold text-ink">Tourism &amp; heritage experiences</p>
                  <p className="text-[11px] text-muted">Research notebook</p>
                </div>
              </div>
              <span className="rounded-full border border-line bg-paper px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                Illustrative workspace
              </span>
            </div>
            <div className="p-3 sm:p-4">
              <ProductPreview />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-paper px-4 py-3.5 sm:px-5">
              <p className="text-[11.5px] text-muted">Your taxonomy. Your journal&apos;s guideline. Your judgement.</p>
              <Link
                href="/how-it-works"
                className="group inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-accent-ink transition-colors hover:text-accent"
              >
                See the complete workflow
                <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* -------------------------------------------------------------- */}
      {/* Move beyond collecting papers — before → after columns.         */}
      {/* -------------------------------------------------------------- */}
      <section className="border-y border-line bg-paper-2/40">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
          <Reveal>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-ink">
              Make progress where it matters
            </p>
            <h2 className="mt-4 max-w-2xl font-serif text-[1.9rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.4rem]">
              Move beyond collecting papers.
              <br />
              Start building your case.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {PROGRESS.map((item, index) => (
              <Reveal key={item.title} index={index} stagger={100} distance={22}>
                <div className="flex h-full flex-col border-t-2 border-ink pt-6">
                  <ArrowRight className="size-4 text-accent" />
                  <p className="mt-4 flex items-center gap-2 text-[12.5px] text-muted">{item.from}</p>
                  <h3 className="mt-2 font-serif text-[1.35rem] font-semibold tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-ink-2">{item.body}</p>
                  <p className="mt-5 flex items-center gap-2 text-[12.5px] font-medium text-ink">
                    <CheckCircle2 className="size-4 shrink-0 text-accent" />
                    {item.outcome}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- */}
      {/* A clear next step — dark band, numbered stages.                 */}
      {/* -------------------------------------------------------------- */}
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-soft">
                From first article to final check
              </p>
              <h2 className="mt-4 font-serif text-[1.9rem] font-semibold leading-tight tracking-tight sm:text-[2.4rem]">
                A clear next step.
                <br />
                At every stage.
              </h2>
            </Reveal>
            <Reveal index={1} distance={14}>
              <Link
                href="/how-it-works"
                className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink-muted transition-colors hover:text-white"
              >
                How it works
                <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {STAGES.map((stage, index) => (
              <Reveal key={stage.number} index={index} stagger={100} distance={20}>
                <div className="border-t border-ink-line pt-6">
                  <p className="font-serif text-[2rem] font-semibold tabular-nums tracking-tight text-ink-muted">
                    {stage.number}
                  </p>
                  <h3 className="mt-3 text-[16px] font-semibold text-white">{stage.title}</h3>
                  <p className="mt-2 max-w-xs text-[13.5px] leading-relaxed text-ink-muted">{stage.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal index={2} distance={16}>
            <Link
              href="/register"
              className="mt-12 inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 text-[14.5px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-accent-2 hover:shadow-md active:scale-[0.98]"
            >
              Build your first evidence row
              <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------------- */}
      {/* Automate the tabulating. Keep the judgement.                    */}
      {/* -------------------------------------------------------------- */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal distance={24}>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-ink">
              Research support. Not a shortcut.
            </p>
            <h2 className="mt-4 font-serif text-[1.9rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.4rem]">
              Automate the tabulating.
              <br />
              Keep the judgement.
            </h2>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-ink-2">
              Your doctorate needs your thinking. Kadi gives you structure and traceability so you
              can spend more of your time evaluating evidence, shaping your argument and working
              with your supervisor.
            </p>
            <Link
              href="/why-kadi"
              className="group mt-7 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-accent-ink transition-colors hover:text-accent"
            >
              Why researchers choose Kadi
              <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>

          <div className="flex flex-col justify-center gap-4">
            {JUDGEMENT_POINTS.map((point, index) => (
              <Reveal key={point.title} index={index} stagger={100} distance={18}>
                <div className="flex items-start gap-4 rounded-xl border border-line bg-card p-5 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-14px_rgba(15,18,24,0.22)]">
                  <span className="grid size-10 shrink-0 place-items-center rounded-md bg-accent-soft text-accent-ink">
                    <point.icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-[14.5px] font-semibold text-ink">{point.title}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-ink-2">{point.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- */}
      {/* Pricing — one-off packs.                                        */}
      {/* -------------------------------------------------------------- */}
      <section id="pricing" className="border-y border-line bg-paper-2/40">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-ink">
              Start free. Top up when you need to.
            </p>
            <h2 className="mt-4 font-serif text-[1.9rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.4rem]">
              Your research moves at your pace.
              <br />
              Your pricing should too.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[14.5px] leading-relaxed text-ink-2">
              100,000 free tokens to start. Then one-off packs from $10. No recurring fees. Tokens
              never expire. Failed calls are never billed.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {TOKEN_PACKS.map((pack, index) => {
              const isFeaturedPack = pack.id === "research";
              return (
                <Reveal key={pack.id} index={index} stagger={110} distance={24} className="relative">
                  {isFeaturedPack ? (
                    <span className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-accent px-3.5 py-1 text-[11px] font-semibold text-white">
                      Best value
                    </span>
                  ) : null}
                  <div
                    className={`flex h-full flex-col rounded-2xl bg-card p-7 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_16px_30px_-16px_rgba(15,18,24,0.22)] ${
                      isFeaturedPack
                        ? "border-2 border-accent shadow-[0_12px_36px_-18px_rgba(47,79,216,0.4)]"
                        : "border border-line"
                    }`}
                  >
                    <h3 className="text-[15px] font-semibold text-ink">{pack.name}</h3>
                    <p className="mt-1 text-[12.5px] text-muted">{PACK_TAGLINES[pack.id]}</p>
                    <p className="mt-5 text-[2.4rem] font-bold leading-none tracking-tight text-ink">
                      ${pack.priceUsd}
                      <span className="ml-1.5 align-middle text-[13px] font-normal text-muted">once</span>
                    </p>
                    <p className="mt-2 text-[12.5px] text-muted">
                      {new Intl.NumberFormat("en-US").format(pack.tokens)} tokens · never expire
                    </p>
                    <div className="my-5 h-px bg-line" />
                    <ul className="space-y-3.5">
                      {(PACK_FEATURES[pack.id] ?? []).map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-[13px] text-ink-2">
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-7">
                      <Link
                        href="/register"
                        className={`block w-full rounded-md py-3 text-center text-[14px] font-semibold transition-colors ${
                          isFeaturedPack
                            ? "bg-accent text-white hover:bg-accent-2"
                            : "border border-line-2 text-ink hover:border-accent/40"
                        }`}
                      >
                        Start free →
                      </Link>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal index={1} distance={14} className="mt-10">
            <p className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12.5px] text-muted">
              <span>Payments by Paystack</span>
              <span>Card &amp; mobile money</span>
              <span>Cedis or dollars</span>
              <Link href="/pricing" className="font-medium text-accent-ink transition-colors hover:text-accent">
                Full pricing details
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------------- */}
      {/* Built in Ghana.                                                 */}
      {/* -------------------------------------------------------------- */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-line bg-paper-2/60 p-8 sm:p-10 lg:flex-row lg:items-center">
          <Reveal distance={18}>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-ink">
              Built in Ghana
            </p>
            <h2 className="mt-3 font-serif text-[1.7rem] font-semibold tracking-tight text-ink sm:text-[2rem]">
              Local payments. Serious research.
            </h2>
            <p className="mt-3 max-w-lg text-[14.5px] leading-relaxed text-ink-2">
              Pay in cedis with mobile money. Review to your department&apos;s taxonomy.
            </p>
          </Reveal>
          <Reveal index={1} distance={18}>
            <Link
              href="/ghana"
              className="group inline-flex shrink-0 items-center gap-2 rounded-md bg-accent px-6 py-3.5 text-[14.5px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-accent-2 active:scale-[0.98]"
            >
              Explore Kadi in Ghana
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------------- */}
      {/* FAQ.                                                            */}
      {/* -------------------------------------------------------------- */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal distance={22}>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-ink">
                Before you start
              </p>
              <h2 className="mt-4 font-serif text-[1.9rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.4rem]">
                Good questions.
                <br />
                Straight answers.
              </h2>
              <p className="mt-5 max-w-sm text-[14.5px] leading-relaxed text-ink-2">
                What Kadi does, what stays yours, and how you pay.
              </p>
            </Reveal>
            <Reveal index={1} distance={22}>
              <FaqAccordion faqs={[...HOME_FAQS]} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- */}
      {/* Closing CTA.                                                    */}
      {/* -------------------------------------------------------------- */}
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-8 lg:py-28">
          <Reveal>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-soft">
              Less tabulating. More thinking.
            </p>
            <h2 className="mt-5 font-serif text-[2rem] font-semibold leading-tight tracking-tight sm:text-[2.6rem]">
              Bring better evidence to your next supervision meeting.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-ink-muted">
              Create your workspace, upload your first article, and start building a review you can
              stand behind.
            </p>
          </Reveal>
          <Reveal index={1} distance={16}>
            <Link
              href="/register"
              className="mt-9 inline-flex items-center gap-2 rounded-md bg-accent px-7 py-4 text-[15px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-accent-2 hover:shadow-md active:scale-[0.98]"
            >
              Start with 100,000 free tokens
              <ArrowRight className="size-4" />
            </Link>
            <p className="mt-5 text-[12.5px] text-ink-muted">
              No card needed · No subscription · Your PDFs stay on your device
            </p>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

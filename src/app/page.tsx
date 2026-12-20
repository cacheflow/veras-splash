<<<<<<< Updated upstream
"use client";

import { useState } from "react";
import Image from "next/image";
import { VendorEcosystem } from "@/components/marketing/vendor-ecosystem";
import {
  ArrowRight,
  ChevronRight,
  ImageOff,
  Menu,
  MessageSquareWarning,
  PencilLine,
  ShieldUser,
  ShoppingBag,
  X,
} from "lucide-react";

const decisions = [
  ["Messaging · Stream", "Restrict", "verify"],
  ["Livestream · Mux", "Disable", "review"],
  ["Marketplace · Internal", "Suspend", "review"],
=======
import { ArrowRight } from "lucide-react";
import { DecisionComposition } from "@/components/marketing/decision-composition";
import {
  ArchitectureIllustration,
  IndustryGlyph,
  UseCaseIllustration,
} from "@/components/marketing/product-illustrations";
import visual from "@/components/marketing/visual-system.module.css";
import { GET_STARTED_HREF, Logo } from "@/components/marketing/primitives";
import { SiteHeader } from "@/components/marketing/site-header";

const industries = [
  "Adult & creator platforms",
  "Dating & social",
  "Livestreaming",
  "Marketplaces",
  "Gaming",
  "AI companions",
];

const tools = ["Stream", "Hive", "Persona", "Fingerprint", "Clerk", "Zendesk"];

const useCases = [
  {
    title: "Ban evasion",
    body: "Catch banned users coming back on new accounts by linking devices, payment details, and behavior across every signup.",
  },
  {
    title: "Harassment and contact after a block",
    body: "See the whole pattern—reports, blocks, and messages—so repeated targeting is never treated as a first offense.",
  },
  {
    title: "Off-platform steering",
    body: "Flag accounts pushing people toward outside payment links and channels before your payment processor finds them first.",
  },
  {
    title: "Repeat offenders",
    body: "Every warning, strike, and restriction from every tool sits on one account record, so the response matches the history.",
  },
  {
    title: "Appeals and audits",
    body: "Each decision keeps its evidence, policy version, and reviewer, ready for an appeal, a regulator, or your acquirer.",
  },
];

const reasons = [
  {
    title: "One history across every tool",
    body: "Flags and decisions from your moderation, identity, and messaging vendors—and your own systems—land on one timeline per account.",
  },
  {
    title: "Your policies, versioned",
    body: "You write the rules. Veras applies them and records which version decided each case, so reviews stay fair as rules change.",
  },
  {
    title: "Enforcement that fits, then expires",
    body: "Warnings, messaging pauses, publishing limits, and bans, applied through your stack and lifted on schedule. Permanent calls wait for a person.",
  },
  {
    title: "Built for high-risk platforms",
    body: "For adult, creator, dating, and other platforms many vendors won’t serve, with the paper trail processors and card networks ask for.",
  },
>>>>>>> Stashed changes
];
const signals = ["Moderation tools", "Messaging services", "Video infrastructure", "Identity providers", "Support systems", "Internal services"];
const useCases = [
  ["Content safety", "Coordinate content reviews, removals and publishing restrictions.", ImageOff],
  ["Account safety", "Manage account violations, suspensions and reinstatements.", ShieldUser],
  ["Behavioral safety", "Respond to harassment, spam and unwanted interactions.", MessageSquareWarning],
  ["Marketplace safety", "Enforce policies governing listings, promotions and commercial activity.", ShoppingBag],
] as const;

<<<<<<< Updated upstream
function Logo() {
=======
const primaryCta =
  "group inline-flex items-center justify-center gap-2 rounded-lg bg-[#6950c9] px-5 py-3 text-sm font-semibold !text-white hover:bg-[#543bac]";
const secondaryCta =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-stone-300 bg-transparent px-5 py-3 text-sm font-semibold text-stone-900 hover:bg-stone-100";

function BookDemo() {
>>>>>>> Stashed changes
  return (
    <a href="#top" aria-label="Veras home" className="flex items-center gap-2 text-sm font-semibold text-white">
      <Image
        src="/images/veras-logo.png"
        alt="Veras"
        width={97}
        height={24}
        className="h-6 w-auto rounded"
      />
      Veras
    </a>
  );
}
<<<<<<< Updated upstream
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-indigo-400">
      <span className="h-px w-5 bg-current opacity-40" />
      {children}
    </p>
  );
}
function SectionHeading({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <div className="max-w-2xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-balance text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {body && (
        <p className="mt-5 text-base leading-7 text-neutral-400 sm:text-lg">
          {body}
        </p>
      )}
    </div>
  );
}
function ProductVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="absolute -inset-12 rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c10]/95 shadow-2xl shadow-black/50">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4 sm:px-6">
          <div>
            <p className="mb-0 text-sm font-semibold text-white">Policy violation #4829</p>
            <p className="mt-1 mb-0 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
              Illustrative enforcement workflow
            </p>
          </div>
          <span className="inline-flex h-6 shrink-0 items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 font-mono text-[10px] font-semibold uppercase leading-none tracking-[0.12em] text-emerald-800">
            <span className="size-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
            Example
          </span>
        </div>
        <div className="divide-y divide-white/[0.055] px-3 py-2 sm:px-4">
          {decisions.map(([action, decision, tone]) => (
            <div
              key={action}
              className="flex items-center justify-between px-2 py-3.5"
            >
              <span className="text-sm text-neutral-300">{action}</span>
              <span
                className={`inline-flex h-6 w-24 items-center justify-center rounded-full border font-mono leading-none text-[10px] font-semibold uppercase tracking-[0.12em] ${tone === "allow" ? "border-emerald-200 bg-emerald-50 text-emerald-800" : tone === "verify" ? "border-sky-200 bg-sky-50 text-sky-800" : "border-amber-200 bg-amber-50 text-amber-800"}`}
              >
                {decision}
              </span>
            </div>
          ))}
        </div>
        <div className="flex justify-between border-t border-white/[0.07] bg-white/[0.015] px-5 py-3.5 font-mono text-[10px] text-neutral-500 sm:px-6">
          <span>One policy · three services</span>
          <span>Proposed actions</span>
        </div>
      </div>
    </div>
  );
}
=======
>>>>>>> Stashed changes

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main
      id="top"
      className={`${visual.theme} veras-light relative min-h-screen overflow-hidden text-stone-900`}
    >
<<<<<<< Updated upstream
      <div className="veras-grid-bg pointer-events-none absolute inset-0 opacity-35" />
      <header className="relative z-20 border-b border-white/[0.06] bg-[#07080a]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <Logo />
          <nav className="hidden items-center gap-7 text-sm text-neutral-400 md:flex">
            <a href="#how-it-works" className="veras-nav-link">
              How it works
            </a>
            <a href="#use-cases" className="veras-nav-link">
              Use cases
            </a>
            <a href="#integrations" className="veras-nav-link">Integrations</a>
            <a href="/dashboard" className="veras-nav-link">
              Product preview
            </a>
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <a
              href="#api"
              className="veras-nav-link px-3 py-2 text-sm"
            >
              View docs
            </a>
            <a
              href="mailto:lex@onveras.com?subject=Veras%20demo"
              className="rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-black hover:bg-neutral-200"
            >
              Book a demo
            </a>
          </div>
          <button
            className="rounded-lg border border-white/10 p-2 text-neutral-300 md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-white/[0.06] bg-[#090a0d] px-5 py-5 md:hidden">
            <div className="veras-mobile-nav flex flex-col gap-4 text-sm">
              <a href="#how-it-works" onClick={() => setMenuOpen(false)}>
                How it works
              </a>
              <a href="#use-cases" onClick={() => setMenuOpen(false)}>
                Use cases
              </a>
              <a href="#integrations" onClick={() => setMenuOpen(false)}>Integrations</a>
              <a href="/dashboard">Product preview</a>
              <a href="#api" onClick={() => setMenuOpen(false)}>
                View docs
              </a>
              <a
                href="mailto:lex@onveras.com?subject=Veras%20demo"
                className="rounded-lg bg-white px-4 py-2.5 text-center font-semibold text-black"
              >
                Book a demo
              </a>
            </div>
=======
      <a href="#main-content" className="veras-skip-link">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main-content">
        {/* 1 — Hero */}
        <section className="relative z-10 mx-auto max-w-6xl px-5 pb-20 pt-20 text-center sm:px-8 sm:pt-28 lg:pb-24 lg:pt-24">
          <h1 className="veras-hero-title mx-auto max-w-4xl text-balance font-semibold tracking-[-0.05em] text-stone-900">
            Trust &amp; safety for high-risk platforms
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-balance text-lg leading-8 text-stone-600 sm:text-xl">
            Every flag, every decision, and every appeal on one account
            history—enforced under your policies, with a paper trail your
            processor will accept.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <BookDemo />
            <a href="/dashboard" className={secondaryCta}>
              See the product preview
            </a>
          </div>

          <div className="mx-auto mt-16 max-w-5xl">
            <DecisionComposition />
          </div>

          <div className="mt-16">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
              Built for
            </p>
            <ul className={visual.industryList}>
              {industries.map((industry, index) => (
                <li key={industry}>
                  <IndustryGlyph index={index} />
                  {industry}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 2 — Use cases */}
        <section
          id="use-cases"
          aria-labelledby="use-cases-heading"
          className="relative z-10 border-t border-stone-200 bg-white"
        >
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6950c9]">
              Use cases
            </p>
            <h2
              id="use-cases-heading"
              className="veras-section-title mt-4 max-w-2xl text-balance font-semibold tracking-[-0.04em] text-stone-900"
            >
              Built for the abuse that’s hardest to pin down
            </h2>
            <p className="mt-5 text-xs text-stone-500">
              Illustrative account scenarios, evaluated under your policies.
            </p>
            <ul className={visual.useCaseGrid}>
              {useCases.map((item, index) => (
                <li key={item.title} className={visual.useCaseItem}>
                  <UseCaseIllustration index={index} />
                  <div className={visual.useCaseText}>
                    <h3 className="m-0 text-base font-semibold text-stone-900">
                      {item.title}
                    </h3>
                    <p className="m-0 mt-3 text-sm leading-6 text-stone-600">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
              <li className={visual.caseCta}>
                <span className={visual.caseCtaGlyph} aria-hidden="true">
                  ↗
                </span>
                <p className="m-0 text-sm leading-6 text-stone-700">
                  Have a different problem? Most platforms start with the one
                  their users feel first.
                </p>
                <a
                  href={GET_STARTED_HREF}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#6950c9]"
                >
                  Tell us about yours
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </section>

        {/* 3 — Why Veras */}
        <section
          id="why"
          aria-labelledby="why-heading"
          className="relative z-10 border-t border-stone-200"
        >
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[.9fr_1.1fr] lg:gap-20 lg:px-10">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6950c9]">
                Why Veras
              </p>
              <h2
                id="why-heading"
                className="veras-section-title mt-4 text-balance font-semibold tracking-[-0.04em] text-stone-900"
              >
                The difference is the account
              </h2>
              <p className="mt-5 max-w-md text-base leading-7 text-stone-600 sm:text-lg">
                Your moderation, identity, and messaging tools each see one
                slice. Veras sees the whole account, decides under your rules,
                and acts across your app.
              </p>
              <div className="mt-10">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                  Works alongside the tools you already run
                </p>
                <ul className="m-0 mt-4 flex list-none flex-wrap gap-x-7 gap-y-2 p-0">
                  {tools.map((tool) => (
                    <li
                      key={tool}
                      className="text-base font-semibold tracking-tight text-stone-400"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 max-w-md text-xs leading-5 text-stone-500">
                  Examples of services Veras can coordinate. Integrations are
                  confirmed with each design partner.
                </p>
              </div>
            </div>
            <dl className={visual.reasonsGrid}>
              {reasons.map((reason, index) => (
                <div key={reason.title} className={visual.reason}>
                  <dt className="text-base font-semibold text-stone-900">
                    <ArchitectureIllustration index={index} />
                    {reason.title}
                  </dt>
                  <dd className="m-0 mt-3 text-sm leading-6 text-stone-600">
                    {reason.body}
                  </dd>
                </div>
              ))}
            </dl>
>>>>>>> Stashed changes
          </div>
        )}
      </header>

<<<<<<< Updated upstream
      <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-20 sm:px-8 sm:pt-28 lg:grid-cols-[1.05fr_.95fr] lg:gap-20 lg:px-10 lg:pb-32 lg:pt-36">
        <div className="max-w-3xl">
          <Eyebrow>Trust & safety for high-risk platforms</Eyebrow>
          <h1 className="veras-hero-title font-semibold tracking-[-0.05em] text-white">
            Harassment, harmful content and abuse.{" "}
            <br className="hidden sm:block" />
            One coordinated response.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-neutral-400 sm:text-xl">
            Connect your existing safety tools to restrict messaging, remove content and manage account privileges across your platform.
          </p>
          <p className="mt-5 text-sm font-medium text-neutral-300">Less manual work. Faster response. Consistent enforcement.</p>
          <p className="mt-3 text-xs leading-5 text-neutral-500">Product preview. Workflows and integrations shown are illustrative; contact us to discuss availability.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="mailto:lex@onveras.com?subject=Veras%20demo"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-neutral-200"
            >
              Book a demo{" "}
              <ArrowRight className="size-4 group-hover:translate-x-0.5" />
            </a>
            <a
              href="/dashboard"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.025] px-5 py-3 text-sm font-semibold text-white hover:bg-white/[0.05]"
            >
              View demo <ChevronRight className="size-4" />
            </a>
          </div>
        </div>
        <ProductVisual />
      </section>

      <section className="relative z-10 border-y border-white/[0.06] bg-white/[0.012]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[.75fr_1.25fr] lg:px-10">
          <SectionHeading
            eyebrow="One place"
            title="One incident. Too many systems."
          />
          <div className="max-w-2xl lg:pt-8">
            <p className="text-lg leading-8 text-neutral-300">
              A harassment report comes in. Your team investigates, restricts messaging, takes down a livestream and suspends marketplace access—each in a different tool.
            </p>
            <p className="mt-5 text-lg leading-8 text-neutral-500">
              Veras connects those steps so your team can act consistently across your platform.
            </p>
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-10"
      >
        <SectionHeading
          eyebrow="How it works"
          title="From policy to coordinated enforcement."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] lg:grid-cols-3">
          <div className="bg-[#090a0d] p-6 sm:p-8">
            <span className="font-mono text-xs text-indigo-400">01</span>
            <h3 className="mt-5 text-xl font-semibold text-white">
              Connect your tools
            </h3>
            <p className="mt-3 text-sm leading-6 text-neutral-400">
              Bring together the moderation tools and services your team already uses.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-2">
              {signals.map((signal) => (
                <span
                  key={signal}
                  className="rounded-md border border-white/[0.06] bg-white/[0.025] px-2.5 py-2 text-xs text-neutral-400"
                >
                  {signal}
                </span>
              ))}
=======
        {/* 4 — Call to action */}
        <section
          aria-labelledby="cta-heading"
          className="relative z-10 px-5 pb-24 sm:px-8 sm:pb-32 lg:px-10"
        >
          <div className="mx-auto max-w-7xl rounded-2xl bg-[#241a3b] px-6 py-16 text-center sm:px-10 sm:py-24">
            <div className="mx-auto max-w-2xl">
              <h2
                id="cta-heading"
                className="veras-section-title text-balance text-center font-semibold tracking-[-0.04em] !text-[#f7f3ff]"
              >
                Start with the report you hate most
              </h2>
            </div>
            <p className="mx-auto mt-5 max-w-xl text-balance text-base leading-7 !text-[#d8cee9] sm:text-lg">
              Bring us the abuse problem your users feel first. We’ll set up a
              focused pilot around it and build from there.
            </p>
            <div className="mt-9 flex justify-center">
              <a
                href={GET_STARTED_HREF}
                className="group inline-flex items-center justify-center gap-2 rounded-lg !bg-[#f7f3ff] px-5 py-3 text-sm font-semibold !text-[#241a3b] hover:!bg-[#ffffff]"
              >
                Talk to us
                <ArrowRight
                  className="size-4 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
>>>>>>> Stashed changes
            </div>
          </div>
          <div className="bg-[#090a0d] p-6 sm:p-8">
            <span className="font-mono text-xs text-indigo-400">02</span>
            <h3 className="mt-5 text-xl font-semibold text-white">
              Define your policies
            </h3>
            <p className="mt-3 text-sm leading-6 text-neutral-400">
              Decide how your platform responds to abuse, violations and unwanted behavior.
            </p>
            <div className="mt-6 rounded-lg border border-white/[0.07] bg-[#060709] p-4">
              <div className="mb-3 flex items-center gap-2 text-xs text-neutral-500">
                <PencilLine className="size-3.5" /> Example platform policy
              </div>
              <p className="text-sm leading-6 text-neutral-300">
                When a harassment violation is confirmed, restrict messaging, disable the livestream and suspend marketplace privileges pending review.
              </p>
            </div>
          </div>
          <div className="bg-[#090a0d] p-6 sm:p-8">
            <span className="font-mono text-xs text-indigo-400">03</span>
            <h3 className="mt-5 text-xl font-semibold text-white">
              Coordinate enforcement
            </h3>
            <p className="mt-3 text-sm leading-6 text-neutral-400">
              Apply restrictions and moderation decisions across your platform from one place.
            </p>
            <div className="mt-6 rounded-lg border border-white/[0.07] bg-[#060709] p-4 text-sm leading-7 text-neutral-300">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-neutral-500">Illustrative response</p>
              <p className="mb-0">Stream → Restrict messaging</p>
              <p className="mb-0">Mux → Disable livestream</p>
              <p className="mb-0">Internal service → Suspend marketplace access</p>
            </div>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {["review", "restrict", "remove", "suspend", "reinstate"].map(
            (word) => (
              <span
                key={word}
                className="rounded-full border border-white/[0.07] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-neutral-500"
              >
                {word}
              </span>
            ),
          )}
        </div>
      </section>

<<<<<<< Updated upstream
      <section
        id="use-cases"
        className="relative z-10 border-y border-white/[0.06] bg-white/[0.012]"
      >
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
          <SectionHeading
            eyebrow="Use cases"
            title="Safety across your platform."
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2">
            {useCases.map(([title, body, Icon]) => (
              <article
                key={title}
                className="flex flex-col items-start rounded-xl border border-white/[0.07] bg-[#0a0b0e] p-6 text-left transition-colors hover:border-emerald-800/25 sm:p-7"
              >
                <div className="veras-usecase-icon grid size-10 place-items-center rounded-lg">
                  <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-[-0.01em] text-white">
                  {title}
                </h3>
                <p className="mt-2 mb-0 text-sm leading-6 text-neutral-400">
                  {body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <VendorEcosystem />

      <section id="api" className="relative z-10 mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-10">
        <SectionHeading eyebrow="For developers" title="Connect internal systems to your safety workflow." body="Explore how safety signals and enforcement actions could connect to your services. This example illustrates the proposed flow, not a published API contract." />
        <pre className="mt-8 overflow-x-auto rounded-xl border border-white/[0.07] bg-[#060709] p-6 text-xs leading-6 text-neutral-300"><code>{`// Illustrative payload — not a live endpoint or SDK
{
  "signal": "harassment.confirmed",
  "account_id": "account_4829",
  "policy": "restrict_pending_review",
  "proposed_actions": [
    { "service": "messaging", "action": "restrict" },
    { "service": "video", "action": "disable_livestream" },
    { "service": "marketplace", "action": "suspend_access" }
  ]
}`}</code></pre>
        <a href="mailto:hello@onveras.com?subject=Veras%20integration%20documentation" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-400">Request integration documentation <ArrowRight className="size-4" /></a>
      </section>

      <section className="relative z-10 px-5 pb-24 sm:px-8 sm:pb-32 lg:px-10">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500/[0.12] via-[#0c0d12] to-emerald-500/[0.06] px-6 py-14 text-center sm:px-10 sm:py-20">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <div className="flex justify-center">
              <Eyebrow>Start with one safety workflow</Eyebrow>
            </div>
            <h2 className="text-balance text-center text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              Bring your safety operations together.
            </h2>
            <p className="mt-5 max-w-2xl text-center text-base leading-7 text-neutral-400 sm:text-lg">
              Tell us where enforcement breaks down. Explore how Veras could connect your tools and help your team respond consistently.
            </p>
            <a
              href="mailto:lex@onveras.com?subject=Veras%20demo"
              className="group mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-neutral-200"
            >
              Book a demo{" "}
              <ArrowRight className="size-4 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </section>
      <footer className="relative z-10 border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8 lg:px-10">
          <Logo />
          <p className="text-xs text-neutral-600">
            Trust & safety infrastructure for high-risk platforms.
          </p>
          <p className="text-xs text-neutral-600">
=======
      <footer className="relative z-10 border-t border-stone-200">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8 lg:px-10">
          <Logo />
          <p className="mb-0 text-xs text-stone-500">
>>>>>>> Stashed changes
            © {new Date().getFullYear()} Veras
          </p>
        </div>
      </footer>
    </main>
  );
}

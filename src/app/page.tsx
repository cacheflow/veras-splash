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
];

const primaryCta =
  "group inline-flex items-center justify-center gap-2 rounded-lg bg-[#6950c9] px-5 py-3 text-sm font-semibold !text-white hover:bg-[#543bac]";
const secondaryCta =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-stone-300 bg-transparent px-5 py-3 text-sm font-semibold text-stone-900 hover:bg-stone-100";

function BookDemo() {
  return (
    <a href={GET_STARTED_HREF} className={primaryCta}>
      Book a demo
      <ArrowRight
        className="size-4 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </a>
  );
}

export default function Home() {
  return (
    <div
      id="top"
      className={`${visual.theme} veras-light relative min-h-screen overflow-hidden text-stone-900`}
    >
      <SiteHeader />

      <main id="main-content">
        {/* 1 — Hero */}
        <section className="relative z-10 mx-auto max-w-6xl px-5 pb-20 pt-20 text-center sm:px-8 sm:pt-28 lg:pb-24 lg:pt-24">
          <h1 className="veras-hero-title !mx-auto max-w-4xl text-balance font-semibold tracking-[-0.05em] text-stone-900">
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
          </div>
        </section>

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
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-stone-200">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8 lg:px-10">
          <Logo />
          <p className="mb-0 text-xs text-stone-500">
            © {new Date().getFullYear()} Veras
          </p>
        </div>
      </footer>
    </div>
  );
}

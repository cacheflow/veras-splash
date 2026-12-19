import { ArrowRight } from "lucide-react";
import { AccountTimeline } from "@/components/marketing/account-timeline";
import { Availability } from "@/components/marketing/availability";
import { Capabilities } from "@/components/marketing/capabilities";
import { DeveloperExample } from "@/components/marketing/developer-example";
import { Governance } from "@/components/marketing/governance";
import { VendorEcosystem } from "@/components/marketing/vendor-ecosystem";
import {
  Eyebrow,
  GET_STARTED_HREF,
  Logo,
  SectionHeading,
} from "@/components/marketing/primitives";
import { SiteHeader } from "@/components/marketing/site-header";
import { Workflow } from "@/components/marketing/workflow";

const principles = [
  [
    "Watch",
    "One activity history per account",
    "Reports, blocks, messages, warnings, and past decisions build into one timeline, so no one is judged on a single report.",
  ],
  [
    "Watch",
    "Patterns flagged as they form",
    "Contact after a block, a banned user back on a new account, one account targeting many people—Veras notices before the next report arrives.",
  ],
  [
    "Investigate",
    "Finished cases, not alerts",
    "Veras's AI pulls the activity that matters into one case and runs any extra checks it needs, so you start with the answer, not a queue.",
  ],
  [
    "Investigate",
    "Reasons in plain English",
    "Every recommendation shows the facts it rests on and the rule it applies. No mysterious risk scores.",
  ],
  [
    "Enforce",
    "Responses that fit the offense",
    "A warning, a 7-day messaging pause, or a ban—applied under your policies, with sensitive calls waiting for a person's OK.",
  ],
  [
    "Enforce",
    "Follow-through and fair appeals",
    "Limits lift on time, failures get retried or flagged, and appeals arrive next to the original case for a real second look.",
  ],
];

const primaryCta =
  "group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-neutral-200";
const secondaryCta =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.025] px-5 py-3 text-sm font-semibold text-white hover:bg-white/[0.05]";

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

function ExplorePlatform() {
  return (
    <a href="#platform" className={secondaryCta}>
      See how it works
    </a>
  );
}

export default function Home() {
  return (
    <div
      id="top"
      className="veras-light relative min-h-screen overflow-hidden text-stone-900"
    >
      <div
        className="veras-grid-bg pointer-events-none absolute inset-0 opacity-35"
        aria-hidden="true"
      />
      <a href="#main-content" className="veras-skip-link">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main-content">
        <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1.05fr_.95fr] lg:gap-20 lg:px-10 lg:pb-32 lg:pt-28">
          <div className="max-w-3xl">
            <Eyebrow>Trust &amp; safety for online platforms</Eyebrow>
            <h1 className="veras-hero-title text-balance font-semibold tracking-[-0.05em] text-white">
              AI that helps protect your platform’s community.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-neutral-400 sm:text-xl">
              Veras watches account activity, uses AI to investigate when
              something looks wrong, and enforces your policies—so the people on
              your platform feel safe coming back.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <BookDemo />
              <ExplorePlatform />
            </div>
            <p className="mt-5 text-xs leading-5 text-neutral-500">
              Now onboarding design partners. Interactive preview uses sample
              data.
            </p>
          </div>
          <AccountTimeline />
        </section>

        <section
          aria-labelledby="value-heading"
          className="relative z-10 border-y border-white/[0.06] bg-white/[0.012]"
        >
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-20 lg:px-10">
            <div>
              <SectionHeading
                id="value-heading"
                title="Every report is a person asking for help."
                body="Behind each report is someone who was harassed, scammed, or pushed out of a space they cared about. Behind each restriction is someone who deserves a clear reason and a fair chance to respond. Veras helps you do right by both."
              />
              <p className="mt-5 mb-0 max-w-2xl text-base leading-7 text-neutral-400">
                Veras handles the watching, the legwork, and the follow-through.
                Its AI investigates, your policies decide, and the hard calls
                stay with people.
              </p>
            </div>
            <dl className="m-0 grid content-start gap-x-8 gap-y-8 sm:grid-cols-2">
              {principles.map(([step, title, body]) => (
                <div key={title} className="border-t border-stone-300 pt-4">
                  <p className="veras-code mb-2 text-[10px] font-semibold uppercase tracking-widest text-indigo-400">
                    {step}
                  </p>
                  <dt className="text-sm font-semibold text-white">{title}</dt>
                  <dd className="m-0 mt-2 text-sm leading-6 text-neutral-400">
                    {body}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Workflow />
        <Capabilities />
        <Governance />
        <VendorEcosystem />
        <DeveloperExample />
        <section
          id="use-cases"
          aria-labelledby="customers-heading"
          className="relative z-10 mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-10"
        >
          <SectionHeading
            id="customers-heading"
            eyebrow="Who we help"
            title="A safer place to connect, create, and do business."
            body="For platforms where people meet, message, sell, and create—and where one bad actor can drive good people away."
          />
          <ul className="m-0 mt-8 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Creator platforms",
              "Online marketplaces",
              "Dating and social platforms",
              "Gaming communities",
              "Livestreaming platforms",
              "High-risk digital businesses",
            ].map((customer) => (
              <li
                key={customer}
                className="rounded-lg border border-stone-200 bg-white px-5 py-4 text-sm font-medium"
              >
                {customer}
              </li>
            ))}
          </ul>
        </section>
        <Availability />

        <section
          aria-labelledby="cta-heading"
          className="relative z-10 px-5 pb-24 sm:px-8 sm:pb-32 lg:px-10"
        >
          <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-white/10 bg-emerald-800/[0.04] px-6 py-14 sm:px-10 sm:py-20">
            <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
              <h2
                id="cta-heading"
                className="veras-section-title text-balance font-semibold tracking-[-0.04em] text-white"
              >
                Make your platform a place people trust.
              </h2>
              <p className="mt-5 max-w-2xl text-balance text-center text-base leading-7 text-neutral-400 sm:text-lg">
                Tell us which reports are hardest to get right today. We can
                start with one—from the first report to a fair resolution—and
                build around how your platform actually works.
              </p>
              <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:flex-row">
                <BookDemo />
                <ExplorePlatform />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8 lg:px-10">
          <Logo />
          <p className="mb-0 text-center text-xs text-neutral-500">
            Watch. Investigate. Enforce.
          </p>
          <p className="mb-0 text-xs text-neutral-500">
            © {new Date().getFullYear()} Veras
          </p>
        </div>
      </footer>
    </div>
  );
}

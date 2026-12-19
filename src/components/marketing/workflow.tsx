import { Ban, Radio, ScanSearch } from "lucide-react";
import { SectionHeading } from "./primitives";

const steps = [
  {
    title: "Watch account activity",
    body: "Send reports, blocks, messages, and other account events. Veras keeps one running history per account and flags patterns as they form. It doesn't score individual posts—it watches what accounts do.",
    example: "Veras · activity & signals",
    Icon: Radio,
  },
  {
    title: "Investigate with AI",
    body: "When something looks wrong, Veras's AI pulls together the relevant activity, runs any extra checks, and writes up what happened, which rule applies, and what it recommends.",
    example: "AI · evidence & recommendation",
    Icon: ScanSearch,
  },
  {
    title: "Enforce your policies",
    body: "Your policies decide the response. Routine actions run within the limits you set, sensitive or permanent calls wait for a person's OK, and Veras applies, expires, and records every action—appeals included.",
    example: "Your policies · actions & appeals",
    Icon: Ban,
  },
];
const controls = [
  "Account suspensions and bans",
  "Warnings and strikes",
  "Messaging pauses",
  "Publishing limits",
  "Feature-level limits",
  "ID or account verification checks",
  "Temporary restrictions",
  "Restoring access on appeal",
];

export function Workflow() {
  return (
    <section
      id="platform"
      aria-labelledby="platform-heading"
      className="relative z-10 border-y border-stone-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
        <SectionHeading
          id="platform-heading"
          eyebrow="How it works"
          title="From the first warning sign to a fair resolution."
          body="Three steps, each with a clear owner: Veras watches, its AI investigates, and your policies decide—with sensitive or borderline calls always going to the person you choose."
        />
        <ol className="m-0 mt-12 grid list-none gap-0 p-0 lg:grid-cols-3">
          {steps.map(({ title, body, example, Icon }, index) => (
            <li
              key={title}
              className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-5 pb-10 last:pb-0 lg:block lg:pr-6 lg:pb-0"
            >
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-10 bottom-0 left-5 w-px bg-stone-300 lg:top-5 lg:right-0 lg:bottom-auto lg:left-10 lg:h-px lg:w-auto"
                />
              )}
              <span className="veras-usecase-icon veras-step-icon relative grid size-10 place-items-center rounded-lg">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-semibold lg:mt-6">{title}</h3>
                <p className="mt-3 mb-0 text-sm leading-6 text-neutral-400">
                  {body}
                </p>
                <p className="veras-code mt-4 mb-0 text-xs leading-5 text-indigo-400">
                  {example}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-14 border-t border-stone-200 pt-8">
          <h3 className="text-lg font-semibold">
            Right-sized responses, not just permanent bans.
          </h3>
          <p className="mt-3 text-sm leading-6 text-neutral-400">
            Sometimes a warning solves the problem. Sometimes messaging just
            needs a 7-day pause. Veras supports proportional actions tailored to
            what your app allows.
          </p>
          <ul className="m-0 mt-6 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {controls.map((control) => (
              <li
                key={control}
                className="rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-sm"
              >
                {control}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

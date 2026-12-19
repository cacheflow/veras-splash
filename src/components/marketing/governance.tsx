import { SectionHeading } from "./primitives";

const safeguards = [
  [
    "Tough calls stay with humans",
    "Sensitive bans and gray-area cases land in a small, understandable inbox with all the facts ready—nothing happens behind your back.",
  ],
  [
    "Clear limits on automation",
    "You choose what Veras can handle on its own and what always needs a human click. A recommendation alone never takes action.",
  ],
  [
    "Every recommendation explained",
    "See the exact facts and the rule behind every proposed action before you approve it—no mysterious risk scores.",
  ],
  [
    "A complete paper trail",
    "Every report, check, approval, and outcome stays linked together, so anyone on your team can trace what happened and why.",
  ],
  [
    "Built-in second chances",
    "Temporary restrictions expire automatically on schedule, and irreversible bans always wait for human sign-off.",
  ],
  [
    "Consistent as your rules evolve",
    "Veras records which version of your policy applied to each case, making reviews and appeals fair even after your rules change.",
  ],
];
export function Governance() {
  return (
    <section
      id="governance"
      aria-labelledby="governance-heading"
      className="relative z-10 border-y border-stone-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
        <SectionHeading
          id="governance-heading"
          eyebrow="You stay in control"
          title="Your community. Your judgment."
          body="You approve the starting policy and decide who reviews sensitive cases. Veras handles the surrounding legwork without taking judgment out of human hands."
        />
        <dl className="m-0 mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {safeguards.map(([title, body]) => (
            <div key={title} className="border-t border-stone-200 pt-5">
              <dt className="text-base font-semibold">{title}</dt>
              <dd className="m-0 mt-3 text-sm leading-6 text-neutral-400">
                {body}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

import { SectionHeading } from "./primitives";

const workflows = [
  {
    title: "Repeat offenders & account history",
    body: "Stop treating every report like a first offense. See past warnings, blocks, and restrictions before deciding what to do.",
    trigger: "Report arrives with full account history",
    investigation: "Check past warnings, blocks, and active limits",
    result: "Recommend an action that matches the pattern",
  },
  {
    title: "Harassment & unwanted messaging",
    body: "Catch repeated unwanted contact, spam, and people messaging around blocks—even when a single report looks minor.",
    trigger: "User reports or repeated blocks",
    investigation: "Spot patterns across messages and sessions",
    result: "Pause messaging or add feature limits",
  },
  {
    title: "Marketplace & listing abuse",
    body: "Protect buyers and honest sellers by investigating prohibited listings, scams, and repeat rule-breakers.",
    trigger: "Flagged listing and seller history",
    investigation: "Review listing details and past violations",
    result: "Hold or restrict publishing until resolved",
  },
  {
    title: "Fair reviews & appeals",
    body: "Give users a real second look when they appeal—without anyone digging through Slack threads and old tickets.",
    trigger: "User appeal paired with the original case",
    investigation: "Review new context next to the rule applied",
    result: "Keep the restriction or restore access",
  },
];

export function Capabilities() {
  return (
    <section
      id="agents"
      aria-labelledby="agents-heading"
      className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10"
    >
      <SectionHeading
        id="agents-heading"
        eyebrow="Common workflows"
        title="Start with the safety problem hurting you most."
        body="Most platforms begin with the problem their users feel first—like harassment in DMs or repeat scammers—and expand once that's handled well."
      />
      <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 md:grid-cols-2">
        {workflows.map((item) => (
          <article key={item.title} className="min-w-0 bg-white p-6 sm:p-8">
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="mt-3 mb-6 text-sm leading-6 text-neutral-400">
              {item.body}
            </p>
            <ol className="m-0 list-none space-y-0 rounded-lg border border-stone-200 bg-stone-50 p-4">
              {[item.trigger, item.investigation, item.result].map(
                (step, index) => (
                  <li
                    key={step}
                    className="flex items-baseline gap-3 py-2 text-xs leading-5"
                  >
                    <span className="veras-code text-indigo-400">
                      0{index + 1}
                    </span>
                    {step}
                  </li>
                ),
              )}
            </ol>
          </article>
        ))}
      </div>
    </section>
  );
}

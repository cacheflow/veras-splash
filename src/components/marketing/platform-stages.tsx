import { SectionHeading } from "./primitives";

const stages = [
  {
    title: "For platforms without a trust and safety team",
    body: "Establish foundational trust and safety capabilities without building dedicated detection, policy management and enforcement infrastructure from scratch.",
    points: [
      "Start with the events your application already produces",
      "Write your first policy around one behavior you want to stop",
      "No outside detection provider needed",
    ],
  },
  {
    title: "For established trust and safety teams",
    body: "Centralize behavioral policies, extend existing detection capabilities, integrate external signals and coordinate enforcement across applications and services.",
    points: [
      "Keep policies in one place instead of in each service",
      "Evaluate your existing signals alongside account history",
      "Apply the same decision everywhere an account is active",
    ],
  },
];

export function PlatformStages() {
  return (
    <section
      aria-labelledby="stages-heading"
      className="relative z-10 border-y border-white/[0.06] bg-white/[0.012]"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
        <SectionHeading
          id="stages-heading"
          eyebrow="Built for every stage"
          title="Your first policy or your five hundredth."
        />
        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-0">
          {stages.map(({ title, body, points }, index) => (
            <div
              key={title}
              className={index === 0 ? "md:pr-12" : "md:border-l md:border-stone-200 md:pl-12"}
            >
              <h3 className="text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 mb-0 text-base leading-7 text-neutral-400">{body}</p>
              <ul className="m-0 mt-6 list-none space-y-3 p-0">
                {points.map((point) => (
                  <li
                    key={point}
                    className="border-l-2 border-emerald-800/30 pl-4 text-sm leading-6 text-neutral-300"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

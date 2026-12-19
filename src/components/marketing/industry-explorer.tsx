"use client";

import { useRef, useState } from "react";
import clsx from "clsx";
import { industries } from "./industries";
import { PolicyBlock, SectionHeading } from "./primitives";

export function IndustryExplorer() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = industries.length - 1;
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section
      id="use-cases"
      aria-labelledby="use-cases-heading"
      className="relative z-10 border-y border-white/[0.06] bg-white/[0.012]"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
        <SectionHeading
          id="use-cases-heading"
          eyebrow="Use cases"
          title="Abuse looks different on every platform."
          body="The same four capabilities apply whether the problem is a harassing message or a guest who never shows up. You write the policy that fits."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10">
          <div
            role="tablist"
            aria-label="Industries"
            onKeyDown={onKeyDown}
            className="flex flex-wrap gap-2 lg:flex-col lg:gap-0 lg:border-l lg:border-stone-200"
          >
            {industries.map(({ id, name }, index) => (
              <button
                key={id}
                ref={(node) => {
                  tabs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`tab-${id}`}
                aria-controls={`panel-${id}`}
                aria-selected={active === index}
                tabIndex={active === index ? 0 : -1}
                onClick={() => setActive(index)}
                className={clsx(
                  "cursor-pointer rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 lg:-ml-px lg:rounded-none lg:border-0 lg:border-l-2 lg:px-5 lg:py-3",
                  active === index
                    ? "border-emerald-800 font-semibold text-emerald-900"
                    : "border-stone-200 text-stone-600 hover:text-stone-900 lg:border-transparent",
                )}
              >
                {name}
              </button>
            ))}
          </div>

          <div className="grid min-w-0">
            {industries.map(({ id, useCases, exampleTitle, example, policy }, index) => (
              <div
                key={id}
                role="tabpanel"
                id={`panel-${id}`}
                aria-labelledby={`tab-${id}`}
                tabIndex={0}
                className={clsx(
                  "col-start-1 row-start-1 grid min-w-0 content-start gap-8 rounded-2xl border border-white/[0.07] bg-[#0a0b0e] p-6 focus-visible:outline-2 focus-visible:outline-emerald-800 sm:p-8 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]",
                  active !== index && "invisible",
                )}
              >
                <div>
                  <h3 className="text-sm font-semibold text-white">Behavior you can write policies for</h3>
                  <ul className="m-0 mt-3 list-none divide-y divide-stone-100 p-0">
                    {useCases.map((useCase) => (
                      <li key={useCase} className="py-2 text-sm text-neutral-400">
                        {useCase}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-white">Example policy: {exampleTitle}</h3>
                  <p className="mt-3 mb-5 text-sm leading-6 text-neutral-400">{example}</p>
                  <PolicyBlock policy={policy} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 border-t border-stone-200 pt-8 md:grid-cols-2 md:gap-10">
          <div>
            <h3 className="text-base font-semibold text-white">Not on the list?</h3>
            <p className="mt-2 mb-0 text-sm leading-6 text-neutral-400">
              These industries are examples, not limits. If your application can send an event for it, you can write a policy about it.
            </p>
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">Use cases, not prebuilt models</h3>
            <p className="mt-2 mb-0 text-sm leading-6 text-neutral-400">
              What Veras can detect depends on the events you send and the policies you define. Example policies and thresholds are illustrative.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowDown, ArrowRight } from "lucide-react";
import { SectionHeading } from "./primitives";

const optionalSignals = ["Content moderation", "Device intelligence", "Support systems", "Internal models"];
const layers = ["Behavioral monitoring", "Policy management", "Abuse detection", "Behavioral enforcement"];
const outputs = [
  ["Authorization", "What an account may do right now"],
  ["Findings", "Potential abuse for your team to review"],
  ["Downstream workflows", "Events for your queues and internal services"],
];

function FlowArrow() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center text-indigo-400">
      <ArrowRight className="hidden size-5 lg:block" />
      <ArrowDown className="size-5 lg:hidden" />
    </div>
  );
}

export function SignalArchitecture() {
  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-10"
    >
      <SectionHeading
        id="architecture-heading"
        eyebrow="Vendor-agnostic"
        title="Works with your application alone. Takes outside signals when you have them."
        body="Your own events are enough to get started. Signals from other tools can feed the same policies, but nothing depends on them."
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <div className="flex flex-col gap-4">
          <div className="rounded-xl border border-emerald-800/30 bg-[#0a0b0e] p-5">
            <h3 className="text-sm font-semibold text-white">Your application</h3>
            <p className="mt-1.5 mb-0 text-sm leading-6 text-neutral-400">
              Messages, orders, sessions, reports and any other event you choose to send
            </p>
          </div>
          <div className="grow rounded-xl border border-dashed border-stone-300 p-5">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-sm font-semibold text-white">External signals</h3>
              <span className="text-xs text-neutral-500">Optional</span>
            </div>
            <ul className="m-0 mt-3 list-none space-y-1.5 p-0">
              {optionalSignals.map((signal) => (
                <li key={signal} className="text-sm text-neutral-400">{signal}</li>
              ))}
            </ul>
          </div>
        </div>

        <FlowArrow />

        <div className="flex flex-col rounded-xl border border-emerald-800/20 bg-emerald-800/[0.05] p-5">
          <h3 className="text-base font-semibold text-white">Veras</h3>
          <p className="mt-1 mb-0 text-sm text-neutral-400">Running your policies</p>
          <ul className="m-0 mt-5 flex grow list-none flex-col justify-end gap-2 p-0">
            {layers.map((layer) => (
              <li
                key={layer}
                className="rounded-lg border border-emerald-800/15 bg-[#0a0b0e] px-4 py-2.5 text-sm text-neutral-300"
              >
                {layer}
              </li>
            ))}
          </ul>
        </div>

        <FlowArrow />

        <ul className="m-0 flex list-none flex-col gap-4 p-0">
          {outputs.map(([title, body]) => (
            <li
              key={title}
              className="flex grow flex-col justify-center rounded-xl border border-white/10 bg-[#0a0b0e] p-5"
            >
              <h3 className="text-sm font-semibold text-white">{title}</h3>
              <p className="mt-1.5 mb-0 text-sm leading-6 text-neutral-400">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

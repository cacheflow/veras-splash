import { ArrowRight } from "lucide-react";

const caught = [
  ["Stream", "Message sent after a block"],
  ["Your app", "Harassment report from a creator"],
  ["Fingerprint", "New signup on a banned device"],
  ["Hive", "Off-platform payment link in a DM"],
];

const identified = [
  "Linked to 2 previously banned accounts",
  "3 reports from different users in 7 days",
  "Kept messaging after being blocked",
];

const enforced = [
  ["Messaging paused", "7 days, lifts automatically"],
  ["Strike added", "Explanation sent to the user"],
  ["New account suspended", "Waiting for a reviewer’s OK"],
];

function Column({
  step,
  title,
  children,
}: {
  step: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col rounded-xl border border-stone-200 bg-white p-5 text-left shadow-[0_1px_2px_rgba(28,25,23,0.04)]">
      <p className="m-0 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#1d6146]">
        {step}
      </p>
      <h3 className="m-0 mt-1 text-sm font-semibold text-stone-900">{title}</h3>
      <div className="mt-4 flex flex-1 flex-col gap-2">{children}</div>
    </div>
  );
}

function Connector() {
  return (
    <div
      className="flex items-center justify-center text-stone-400 lg:px-1"
      aria-hidden="true"
    >
      <ArrowRight className="size-5 rotate-90 lg:rotate-0" />
    </div>
  );
}

/** Sample case showing what Veras catches, identifies, and enforces. */
export function CatchIdentifyEnforce() {
  return (
    <figure className="m-0">
      <div className="grid gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <Column step="01 · Catch" title="Signals from every tool">
          {caught.map(([source, signal]) => (
            <div
              key={signal}
              className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2"
            >
              <p className="m-0 font-mono text-[10px] uppercase tracking-wider text-stone-500">
                {source}
              </p>
              <p className="m-0 mt-0.5 text-[13px] leading-5 text-stone-800">
                {signal}
              </p>
            </div>
          ))}
        </Column>

        <Connector />

        <Column step="02 · Identify" title="One account, one history">
          <div className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2">
            <p className="m-0 font-mono text-[12px] text-stone-900">
              account_4829
            </p>
            <p className="m-0 mt-0.5 text-[12px] text-stone-500">
              Prior warning · 1 confirmed violation
            </p>
          </div>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {identified.map((fact) => (
              <li
                key={fact}
                className="flex gap-2 text-[13px] leading-5 text-stone-700"
              >
                <span
                  className="mt-[7px] size-1.5 shrink-0 rounded-full bg-amber-500"
                  aria-hidden="true"
                />
                {fact}
              </li>
            ))}
          </ul>
          <div className="mt-auto rounded-lg border border-[#1d6146]/20 bg-[#f1f5f0] px-3 py-2">
            <p className="m-0 font-mono text-[10px] uppercase tracking-wider text-[#1d6146]">
              Matches your policy
            </p>
            <p className="m-0 mt-0.5 text-[13px] font-semibold text-stone-900">
              Repeated harassment · v3
            </p>
          </div>
        </Column>

        <Connector />

        <Column step="03 · Enforce" title="Actions in your app">
          {enforced.map(([action, detail]) => (
            <div
              key={action}
              className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2"
            >
              <p className="m-0 text-[13px] font-semibold text-stone-900">
                {action}
              </p>
              <p className="m-0 mt-0.5 text-[12px] leading-5 text-stone-500">
                {detail}
              </p>
            </div>
          ))}
          <p className="m-0 mt-auto pt-1 text-[12px] leading-5 text-stone-500">
            Every step is logged with its evidence, ready for an appeal or an
            audit.
          </p>
        </Column>
      </div>
      <figcaption className="mt-3 text-center text-xs text-stone-500">
        Sample case with illustrative data.
      </figcaption>
    </figure>
  );
}

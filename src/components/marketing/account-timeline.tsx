import { StatusPill } from "./primitives";

const evidence = [
  [
    "09:12",
    "Report came in",
    "Two users reported repeated unwanted messages from the same account.",
  ],
  [
    "09:14",
    "Prior warning on file",
    "This account already had a warning and a confirmed violation in the last 30 days.",
  ],
  [
    "09:16",
    "Contact kept going",
    "They kept messaging after being blocked, despite the earlier warning.",
  ],
];

export function AccountTimeline() {
  return (
    <figure className="m-0 mx-auto w-full max-w-[540px]">
      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xl shadow-stone-900/5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 px-5 py-4">
          <div>
            <p className="mb-1 text-sm font-semibold">
              Harassment report → resolved
            </p>
            <span className="veras-code text-xs text-neutral-500">
              case_1042 · account_4829
            </span>
          </div>
          <StatusPill tone="limit">Sample case</StatusPill>
        </div>
        <div className="px-5 py-5">
          <p className="veras-code mb-4 text-[10px] font-semibold uppercase tracking-widest text-indigo-400">
            01 / Investigation by Veras
          </p>
          <ol className="m-0 list-none space-y-4 p-0">
            {evidence.map(([time, title, detail]) => (
              <li key={time} className="grid grid-cols-[2.5rem_1fr] gap-3">
                <span className="veras-code pt-0.5 text-[11px] text-neutral-500">
                  {time}
                </span>
                <div className="border-l border-stone-200 pl-3">
                  <p className="mb-1 text-xs font-semibold">{title}</p>
                  <p className="mb-0 text-xs leading-5 text-neutral-400">
                    {detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="border-y border-stone-200 bg-stone-50 px-5 py-4">
          <p className="veras-code mb-3 text-[10px] font-semibold uppercase tracking-widest text-indigo-400">
            02 / Under your rules
          </p>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="mb-0 text-sm font-semibold">
              Repeated harassment · Policy v3
            </p>
            <StatusPill tone="violation">Waiting for your OK</StatusPill>
          </div>
          <p className="mt-2 mb-0 text-xs leading-5 text-neutral-400">
            Your policy calls for a 7-day messaging pause. Nothing changes until
            your reviewer approves.
          </p>
        </div>
        <div className="px-5 py-4">
          <p className="veras-code mb-3 text-[10px] font-semibold uppercase tracking-widest text-indigo-400">
            03 / Recommended action
          </p>
          <ul className="m-0 list-none divide-y divide-stone-100 p-0 text-xs">
            {[
              ["Messaging", "Pause outgoing messages for 7 days"],
              [
                "Account",
                "Add a strike and send a clear explanation of the warning",
              ],
              ["Review log", "Save the full record in case they appeal"],
            ].map(([service, action]) => (
              <li key={service} className="py-2">
                <span className="block font-semibold">{service}</span>
                <span className="mt-1 block text-neutral-400">{action}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 mb-0 border-t border-stone-200 pt-3 text-xs text-indigo-400">
            They can still browse and buy—only messaging is paused.
          </p>
        </div>
        <div className="border-t border-stone-200 bg-stone-50 px-5 py-4">
          <p className="veras-code mb-3 text-[10px] font-semibold uppercase tracking-widest text-indigo-400">
            04 / After you approve
          </p>
          <p className="mb-0 text-xs leading-5 text-neutral-400">
            Veras applies the pause, retries or flags any failure, lifts it
            automatically after 7 days, and brings any appeal back to your
            inbox.
          </p>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs leading-5 text-neutral-500">
        Sample case with illustrative data.
      </figcaption>
    </figure>
  );
}

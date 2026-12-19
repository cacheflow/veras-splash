import { SectionHeading } from "./primitives";

const connections = [
  ["Your product", "Send reports, blocks, and key account activity"],
  [
    "Checks behind the scenes",
    "Content, identity, and risk checks run only when a case needs them",
  ],
  [
    "Actions in your app",
    "Pause messaging, limit publishing, send warnings, or restrict accounts",
  ],
];

export function VendorEcosystem() {
  return (
    <section
      id="integrations"
      aria-labelledby="ecosystem-heading"
      className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10"
    >
      <SectionHeading
        id="ecosystem-heading"
        eyebrow="No vendor stack required"
        title="One workflow. We coordinate the checks underneath."
        body="You shouldn't have to shop for, integrate, and manage separate moderation, identity, and risk tools before getting started. Veras picks and runs the checks each case needs behind the scenes."
      />
      <dl className="m-0 mt-8 grid gap-6 sm:grid-cols-3">
        {connections.map(([title, body]) => (
          <div key={title} className="border-t border-stone-200 pt-4">
            <dt className="text-sm font-semibold">{title}</dt>
            <dd className="m-0 mt-2 text-sm leading-6 text-neutral-400">
              {body}
            </dd>
          </div>
        ))}
      </dl>
      <details className="mt-6 rounded-lg border border-stone-200 bg-white px-5 py-4 text-sm">
        <summary className="cursor-pointer font-medium">
          Already using safety tools?
        </summary>
        <p className="mt-3 mb-0 text-sm leading-6 text-neutral-400">
          We can work alongside providers you already pay for instead of
          forcing a rip-and-replace. Names like Hive, Persona, SEON, Stream,
          Mux, or Zendesk illustrate the kinds of services Veras can coordinate;
          exact integrations are confirmed together during your pilot.
        </p>
      </details>
    </section>
  );
}

import { GET_STARTED_HREF, SectionHeading } from "./primitives";

const response = {
  case_id: "case_1042",
  account_id: "account_4829",
  activity: [
    { id: "evt_201", event: "report.created", reason: "harassment", at: "09:12" },
    { id: "evt_202", event: "block.created", by: "account_7731", at: "09:13" },
    { id: "evt_203", event: "message.sent", to: "account_7731", at: "09:16" },
  ],
  investigation: {
    written_by: "veras_ai",
    summary:
      "Kept messaging a user who blocked them, with a confirmed violation in the last 30 days.",
    evidence: ["evt_201", "evt_202", "evt_203", "decision_0977"],
  },
  policy_evaluation: {
    policy_id: "repeated_harassment",
    version: 3,
    matched: true,
    rule: "contact_after_block AND confirmed_violations_30d >= 1",
  },
  recommended_actions: [
    { service: "messaging", action: "restrict_outbound", duration: "7d" },
    { service: "account_api", action: "record_strike_and_warn" },
  ],
  approval: { required: true, role: "safety_reviewer", status: "pending" },
  execution: { status: "awaiting_approval" },
};

export function DeveloperExample() {
  return (
    <section
      id="api"
      aria-labelledby="api-heading"
      className="relative z-10 mx-auto grid max-w-7xl gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10"
    >
      <div>
        <SectionHeading
          id="api-heading"
          eyebrow="For developers"
          title="Simple to plug in. Easy to audit."
          body="Activity goes in. A cited investigation and a policy decision come out. The AI explains; your versioned policy decides; your engineers can see both."
        />
        <p className="mt-6 text-sm leading-6 text-neutral-400">
          Built to fit into your existing events and internal APIs without
          rewriting how your app works.
        </p>
        <p className="mt-6 rounded-lg border border-stone-200 bg-white p-4 text-sm leading-6 text-neutral-400">
          Sample payload for illustration. Exact event and action shapes are
          scoped per pilot.
        </p>
        <a
          href={GET_STARTED_HREF}
          className="mt-6 inline-block text-sm font-semibold text-indigo-400"
        >
          Talk through your setup →
        </a>
      </div>
      <div className="min-w-0 overflow-hidden rounded-xl border border-stone-200">
        <div className="flex flex-wrap justify-between gap-2 border-b border-stone-200 bg-white px-5 py-4 text-xs">
          <span className="veras-code">GET /cases/case_1042</span>
          <span className="text-neutral-500">Sample JSON</span>
        </div>
        <pre
          tabIndex={0}
          aria-label="Sample case JSON"
          className="veras-code overflow-x-auto bg-[#060709] text-neutral-300"
        >
          <code>{JSON.stringify(response, null, 2)}</code>
        </pre>
      </div>
    </section>
  );
}

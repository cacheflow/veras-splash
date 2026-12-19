import type { PolicyExample } from "./primitives";

export type Industry = {
  id: string;
  name: string;
  useCases: string[];
  exampleTitle: string;
  example: string;
  policy: PolicyExample;
};

/** Use cases come from positioning; example policies are illustrative, not shipped defaults. */
export const industries: Industry[] = [
  {
    id: "adult-creator",
    name: "Adult & Creator Platforms",
    useCases: [
      "Messaging abuse",
      "Harassment",
      "Refund abuse",
      "Subscription abuse",
      "Off-platform solicitation",
      "Ban evasion",
      "Account sharing",
    ],
    exampleTitle: "Off-platform solicitation",
    example: "An account sends a burst of direct messages that point fans to outside links.",
    policy: {
      when: "message.sent",
      conditions: ["messages.sent_2m > 25", "links.off_platform > 10"],
      then: "require_review",
    },
  },
  {
    id: "marketplaces",
    name: "Marketplaces",
    useCases: [
      "Transaction circumvention",
      "Harassment",
      "Review manipulation",
      "Referral abuse",
      "Listing abuse",
      "Cancellation abuse",
    ],
    exampleTitle: "Transaction circumvention",
    example: "A seller keeps sharing contact details with buyers who have never placed an order.",
    policy: {
      when: "message.sent",
      conditions: ["messages.contact_shared_7d >= 3", "recipient.completed_orders = 0"],
      then: "restrict_messaging",
    },
  },
  {
    id: "gaming",
    name: "Gaming",
    useCases: [
      "Multi-accounting",
      "Harassment",
      "Reward farming",
      "Collusion",
      "Account sharing",
      "Restriction circumvention",
    ],
    exampleTitle: "Reward farming",
    example: "A player claims rewards far faster than their time in the game could explain.",
    policy: {
      when: "reward.claimed",
      conditions: ["rewards.claimed_24h > 20", "sessions.minutes_24h < 15"],
      then: "pause_rewards",
    },
  },
  {
    id: "travel",
    name: "Travel & Hospitality",
    useCases: [
      "Reservation abuse",
      "Harassment",
      "Cancellation abuse",
      "Loyalty abuse",
      "Service credit abuse",
      "Repeated no-shows",
    ],
    exampleTitle: "Repeated no-shows",
    example: "A guest books again after missing several reservations this season.",
    policy: {
      when: "reservation.created",
      conditions: ["reservations.no_shows_90d >= 3"],
      then: "require_deposit",
    },
  },
  {
    id: "retail",
    name: "Retail & E-commerce",
    useCases: [
      "Return abuse",
      "Harassment",
      "Coupon abuse",
      "Loyalty abuse",
      "Refund abuse",
      "Reseller policy violations",
    ],
    exampleTitle: "Return abuse",
    example: "A customer sends back most of what they buy, well outside your return policy.",
    policy: {
      when: "return.requested",
      conditions: ["orders.count_180d >= 5", "returns.rate_180d > 0.6"],
      then: "require_review",
    },
  },
  {
    id: "saas-ai",
    name: "SaaS & AI Platforms",
    useCases: [
      "Free-trial abuse",
      "Account sharing",
      "API abuse",
      "Compute resource abuse",
      "Entitlement abuse",
      "Subscription abuse",
    ],
    exampleTitle: "Account sharing",
    example: "One login is active in more places at once than the plan has seats.",
    policy: {
      when: "session.started",
      conditions: ["sessions.concurrent > plan.seats"],
      then: "limit_sessions",
    },
  },
  {
    id: "social-dating",
    name: "Social & Dating Platforms",
    useCases: [
      "Harassment",
      "Messaging abuse",
      "Spam",
      "Malicious reporting",
      "Engagement manipulation",
      "Ban evasion",
    ],
    exampleTitle: "Malicious reporting",
    example: "An account files report after report, and reviewers uphold almost none of them.",
    policy: {
      when: "report.created",
      conditions: ["reports.filed_7d >= 10", "reports.upheld_rate_7d < 0.1"],
      then: "limit_reporting",
    },
  },
];

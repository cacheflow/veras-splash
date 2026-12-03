export type DecisionType = "ALLOW" | "REVIEW" | "RESTRICT" | "SUSPEND";

export const tenant = {
  name: "OnlyCreators",
  initials: "OC",
  environment: "Demo tenant",
};

export type TimelineEvent = {
  title: string;
  detail: string;
  time: string;
  state: "neutral" | "good" | "risk" | "decision";
};

export type EvidenceTone = "good" | "warn" | "bad";

export const decisions = [
  {
    id: "dec_84291",
    user: "Kyle Reyes",
    initials: "KR",
    action: "Messaging · DMs to creator",
    decision: "RESTRICT" as DecisionType,
    confidence: 93,
    reason: "Repeat harassment reports on one creator",
    time: "2m ago",
    risk: 88,
  },
  {
    id: "dec_84290",
    user: "Maya Laurent",
    initials: "ML",
    action: "Creator application",
    decision: "ALLOW" as DecisionType,
    confidence: 98,
    reason: "Age and identity verified",
    time: "6m ago",
    risk: 7,
  },
  {
    id: "dec_84289",
    user: "Tony Marsh",
    initials: "TM",
    action: "Account creation",
    decision: "SUSPEND" as DecisionType,
    confidence: 96,
    reason: "Ban evasion: device linked to banned users",
    time: "11m ago",
    risk: 97,
  },
  {
    id: "dec_84288",
    user: "Simone Park",
    initials: "SP",
    action: "Livestream started",
    decision: "ALLOW" as DecisionType,
    confidence: 94,
    reason: "Established creator pattern",
    time: "17m ago",
    risk: 12,
  },
  {
    id: "dec_84287",
    user: "Derek Lowe",
    initials: "DL",
    action: "Messaging · 40 DMs in 2 min",
    decision: "REVIEW" as DecisionType,
    confidence: 87,
    reason: "Mass promo with off-platform payment links",
    time: "24m ago",
    risk: 79,
  },
];

export const metrics = [
  {
    label: "Decisions today",
    value: "24,817",
    detail: "+8.2% vs yesterday",
    tone: "blue",
  },
  {
    label: "Active restrictions",
    value: "1,284",
    detail: "312 messaging · 96 live",
    tone: "red",
  },
  {
    label: "Reports in queue",
    value: "38",
    detail: "12 nearing SLA",
    tone: "amber",
  },
  {
    label: "Ban evasion caught",
    value: "57",
    detail: "Last 24 hours",
    tone: "violet",
  },
  {
    label: "Signal health",
    value: "99.92%",
    detail: "6 sources online",
    tone: "green",
  },
];

export const vendors = [
  {
    name: "Hive",
    type: "Content moderation",
    status: "Healthy",
    latency: "138ms",
    events: "31.2k",
  },
  {
    name: "Stream",
    type: "Messaging",
    status: "Healthy",
    latency: "64ms",
    events: "48.6k",
  },
  {
    name: "Mux",
    type: "Video & livestream",
    status: "Warning",
    latency: "290ms",
    events: "3.9k",
  },
  {
    name: "Persona",
    type: "Age & identity verification",
    status: "Healthy",
    latency: "146ms",
    events: "2.1k",
  },
  {
    name: "Fingerprint",
    type: "Device intelligence",
    status: "Healthy",
    latency: "82ms",
    events: "8.4k",
  },
  {
    name: "Internal ML",
    type: "Behavior model",
    status: "Degraded",
    latency: "480ms",
    events: "24.8k",
  },
];

export const policies = [
  {
    slug: "harassment-escalation",
    name: "Harassment Escalation",
    description:
      "Restricts messaging when an account draws repeated harassment reports against the same creator.",
    owner: "Trust & Safety",
    status: "Active",
    version: "v3.4",
    updated: "2 hours ago",
    rules: 6,
    decisions: "1,241",
    impact: "3.8%",
    logic: {
      when: "report.created",
      conditions: [
        "reports.harassment_24h >= 2",
        "classifier.harassment > 0.85",
        "target.creator_id = same",
      ],
      then: "restrict_messaging",
    },
    contexts: [
      ["Report context", "Volume, reporter diversity and target"],
      ["Content context", "Classifier scores on reported messages"],
      ["Account context", "History, linked accounts and prior actions"],
    ],
  },
  {
    slug: "ban-evasion",
    name: "Ban Evasion",
    description:
      "Suspends new accounts that share device, payment or identity fingerprints with banned users.",
    owner: "Identity & Access",
    status: "Active",
    version: "v5.1",
    updated: "Yesterday",
    rules: 11,
    decisions: "3,804",
    impact: "1.9%",
    logic: {
      when: "account.created",
      conditions: [
        "device.linked_banned_accounts > 0",
        "payment.fingerprint_matches_banned = true",
        "risk.score > 90",
      ],
      then: "suspend",
    },
    contexts: [
      ["Device context", "Device and network links to banned users"],
      ["Payment context", "Card and payout fingerprint reuse"],
      ["Identity context", "Name, email and username patterns"],
    ],
  },
  {
    slug: "creator-verification",
    name: "Creator Age & Identity Verification",
    description:
      "Requires age and identity checks before creators can publish, go live or receive payouts.",
    owner: "Creator Safety",
    status: "Active",
    version: "v2.8",
    updated: "Nov 16",
    rules: 8,
    decisions: "2,109",
    impact: "5.2%",
    logic: {
      when: "creator.applied",
      conditions: [
        "identity.age_verified = true",
        "selfie.match > 0.95",
        "risk.score < 20",
      ],
      then: "allow",
    },
    contexts: [
      ["Age context", "Document age and liveness check"],
      ["Identity context", "ID, selfie and payout name match"],
      ["Device context", "History and linked entities"],
    ],
  },
  {
    slug: "promo-spam",
    name: "Promo & Off-Platform Solicitation",
    description:
      "Rate-limits mass DMs and routes off-platform payment links to review.",
    owner: "Trust & Safety",
    status: "Monitor",
    version: "v1.9",
    updated: "Nov 12",
    rules: 14,
    decisions: "862",
    impact: "0.7%",
    logic: {
      when: "message.sent",
      conditions: [
        "messages.sent_2m > 25",
        "links.off_platform > 10",
        "device.age_hours < 24",
      ],
      then: "require_review",
    },
    contexts: [
      ["Velocity context", "Message bursts and recipient spread"],
      ["Link context", "Off-platform payment and promo domains"],
      ["Session context", "New device, IP and takeover signals"],
    ],
  },
];

export const timeline: TimelineEvent[] = [
  {
    title: "Account created",
    detail: "Phoenix, US · iOS",
    time: "May 2 · 18:20",
    state: "neutral",
  },
  {
    title: "Subscribed to @sienna.rose",
    detail: "Monthly subscription",
    time: "Nov 20 · 22:05",
    state: "good",
  },
  {
    title: "Harassment report #1",
    detail: "Reported by @sienna.rose · DMs",
    time: "Dec 2 · 21:10",
    state: "risk",
  },
  {
    title: "Harassment report #2",
    detail: "Reported by fan moderator",
    time: "Dec 3 · 09:44",
    state: "risk",
  },
  {
    title: "Messages flagged",
    detail: "Hive · harassment 0.94 on 5 messages",
    time: "Dec 3 · 09:45",
    state: "risk",
  },
  {
    title: "Harassment report #3",
    detail: "Reported by @sienna.rose · DMs",
    time: "Dec 3 · 12:37",
    state: "risk",
  },
  {
    title: "Trust decision generated",
    detail: "Restrict messaging · 93% confidence · 142ms",
    time: "Dec 3 · 12:37",
    state: "decision",
  },
];

type DecisionProfile = {
  id: string;
  user: string;
  action: string;
  detail: string;
  target: string;
  decision: DecisionType;
  confidence: number;
  risk: number;
  latency: string;
  explanation: string;
  explanationDetail: string;
  positives: string[];
  risks: string[];
  insight: string;
  policy: string;
  version: string;
  owner: string;
  recommendation: string;
  recommendationDetail: string;
  entityAge: string;
  location: string;
  usualLocation: string;
  recentEvent: string;
  logic: string[][];
  matched: [string, string][];
  evidence: [string, string, string, EvidenceTone][];
  timeline: TimelineEvent[];
};

export const decisionProfiles = {
  dec_84291: {
    id: "dec_84291",
    user: "Kyle Reyes",
    action: "Messaging",
    detail: "3 harassment reports · 24h",
    target: "creator @sienna.rose",
    decision: "RESTRICT",
    confidence: 93,
    risk: 88,
    latency: "142ms",
    explanation:
      "Repeated, credible harassment reports against a single creator.",
    explanationDetail:
      "Three reports from two reporters, plus classifier hits on the reported messages, crossed the escalation threshold.",
    positives: [
      "Account age: 214 days",
      "No prior enforcement",
      "Active subscriber to 6 creators",
    ],
    risks: [
      "3 harassment reports in 24h, same creator",
      "Hive harassment score 0.94 on 5 messages",
      "Device linked to an account the creator blocked",
      "DM volume 9× his baseline",
    ],
    insight:
      "The creator blocked a different account 6 days ago. That account shares a device ID with this one.",
    policy: "Harassment Escalation",
    version: "v3.4",
    owner: "Trust & Safety",
    recommendation: "Restrict messaging to this creator",
    recommendationDetail:
      "Block DMs to @sienna.rose, hide the reported messages pending review, and disable paid messages for 7 days. Subscriptions stay active.",
    entityAge: "214 days",
    location: "Phoenix, US",
    usualLocation: "Phoenix, US",
    recentEvent: "3rd report 4 min ago",
    logic: [
      ["reports.harassment_24h", ">=", "2"],
      ["classifier.harassment", ">", "0.85"],
      ["target.blocked_linked_account", "=", "true"],
      ["restrict_messaging"],
    ],
    matched: [
      ["3", "reports · 24h"],
      ["0.94", "classifier score"],
      ["true", "linked block"],
    ],
    evidence: [
      ["Hive", "Content classifier", "Harassment 0.94", "bad"],
      ["Stream", "Message velocity", "9× baseline", "bad"],
      ["Fingerprint", "Device", "Linked to blocked acct", "bad"],
      ["Persona", "Identity", "Verified", "good"],
    ],
    timeline,
  },
  dec_84290: {
    id: "dec_84290",
    user: "Maya Laurent",
    action: "Creator application",
    detail: "New creator account",
    target: "Web · United States",
    decision: "ALLOW",
    confidence: 98,
    risk: 7,
    latency: "132ms",
    explanation: "Age, identity, device and payout signals are consistent.",
    explanationDetail:
      "The application passed every active creator-onboarding policy with strong source agreement.",
    positives: [
      "Age verified 18+",
      "ID + selfie match: 99.1%",
      "Device history: 3.2 years",
      "Payout name matches ID",
    ],
    risks: ["Residential proxy detected · low confidence"],
    insight:
      "Persona, device intelligence and the payout record independently resolved to the same person.",
    policy: "Creator Age & Identity Verification",
    version: "v2.8",
    owner: "Creator Safety",
    recommendation: "Approve creator account",
    recommendationDetail:
      "Enable publishing and livestreaming. Apply standard new-creator monitoring for 30 days.",
    entityAge: "New account",
    location: "Austin, US",
    usualLocation: "Austin, US",
    recentEvent: "Age verified 1 min ago",
    logic: [
      ["identity.age_verified", "=", "true"],
      ["selfie.match", ">", "0.95"],
      ["risk.score", "<", "20"],
      ["allow"],
    ],
    matched: [
      ["true", "age verified"],
      ["0.991", "selfie match"],
      ["7", "risk score"],
    ],
    evidence: [
      ["Persona", "Age & identity", "Verified 18+", "good"],
      ["Fingerprint", "Device", "3.2 yr history", "good"],
      ["Hive", "Profile media", "No violations", "good"],
      ["Internal ML", "Behavior", "Low risk", "good"],
    ],
    timeline: [
      {
        title: "Application started",
        detail: "MacBook · Safari",
        time: "10:02",
        state: "neutral",
      },
      {
        title: "Age verified",
        detail: "Persona · ID + liveness",
        time: "10:04",
        state: "good",
      },
      {
        title: "Profile media scanned",
        detail: "Hive · no policy matches",
        time: "10:05",
        state: "good",
      },
      {
        title: "Payout account added",
        detail: "Name matches verified ID",
        time: "10:06",
        state: "good",
      },
      {
        title: "Trust decision generated",
        detail: "Allow · 98% confidence · 132ms",
        time: "10:06",
        state: "decision",
      },
    ],
  },
  dec_84289: {
    id: "dec_84289",
    user: "Tony Marsh",
    action: "Account creation",
    detail: "New fan account",
    target: "Android · Miami, US",
    decision: "SUSPEND",
    confidence: 96,
    risk: 97,
    latency: "118ms",
    explanation: "This account is a likely return of a banned user.",
    explanationDetail:
      "Device, payment and username signals all link it to a cluster banned for harassment.",
    positives: ["Email verified"],
    risks: [
      "Device matches 3 banned accounts",
      "Card fingerprint reused from a banned account",
      "Username pattern matches the banned cluster",
      "Created 20 min after the last appeal was denied",
    ],
    insight:
      "This is the fourth account from the same device cluster in 30 days. The previous three were banned for harassing the same creator.",
    policy: "Ban Evasion",
    version: "v5.1",
    owner: "Identity & Access",
    recommendation: "Suspend and link to the banned cluster",
    recommendationDetail:
      "Suspend before the first message, attach to the existing ban case, and auto-deny new signups from this device cluster.",
    entityAge: "6 min",
    location: "Miami, US",
    usualLocation: "Miami, US (cluster)",
    recentEvent: "Appeal denied 20 min before signup",
    logic: [
      ["device.linked_banned_accounts", ">", "0"],
      ["payment.fingerprint_matches_banned", "=", "true"],
      ["risk.score", ">", "90"],
      ["suspend"],
    ],
    matched: [
      ["3", "banned links"],
      ["true", "card reuse"],
      ["97", "risk score"],
    ],
    evidence: [
      ["Fingerprint", "Device", "3 banned links", "bad"],
      ["Internal ML", "Identity cluster", "Match 0.92", "bad"],
      ["Persona", "Identity", "Not verified", "warn"],
      ["Stream", "Messaging", "No activity yet", "good"],
    ],
    timeline: [
      {
        title: "Prior account banned",
        detail: "Harassment · @sienna.rose",
        time: "Nov 14",
        state: "risk",
      },
      {
        title: "Ban appeal denied",
        detail: "Reviewed by T&S",
        time: "11:01",
        state: "neutral",
      },
      {
        title: "Signup started",
        detail: "Same device ID as banned account",
        time: "11:21",
        state: "risk",
      },
      {
        title: "Payment card added",
        detail: "Fingerprint matches banned account",
        time: "11:23",
        state: "risk",
      },
      {
        title: "Trust decision generated",
        detail: "Suspend · 96% confidence · 118ms",
        time: "11:23",
        state: "decision",
      },
    ],
  },
  dec_84288: {
    id: "dec_84288",
    user: "Simone Park",
    action: "Livestream started",
    detail: "Live · 1,240 viewers",
    target: "Public livestream",
    decision: "ALLOW",
    confidence: 94,
    risk: 12,
    latency: "96ms",
    explanation: "The stream matches a long-running, low-risk creator pattern.",
    explanationDetail:
      "Creator history, verification status and device signals all support going live without friction.",
    positives: [
      "Creator tenure: 2.4 years",
      "412 streams, no violations",
      "Age and identity verified",
      "Consistent streaming device",
    ],
    risks: ["Stream title contains a promo link · low"],
    insight:
      "The promo link points to the creator's own verified merch store, already allow-listed in March.",
    policy: "Established Creator Fast Path",
    version: "v2.1",
    owner: "Creator Safety",
    recommendation: "Allow livestream",
    recommendationDetail:
      "Go live immediately. Hive frame sampling continues for the length of the stream.",
    entityAge: "2.4 years",
    location: "Brooklyn, US",
    usualLocation: "New York, US",
    recentEvent: "Stream started 1 min ago",
    logic: [
      ["creator.tenure_days", ">", "180"],
      ["violations.90d", "=", "0"],
      ["risk.score", "<", "25"],
      ["allow"],
    ],
    matched: [
      ["876", "tenure days"],
      ["0", "violations · 90d"],
      ["12", "risk score"],
    ],
    evidence: [
      ["Mux", "Livestream", "Healthy ingest", "good"],
      ["Hive", "Frame sampling", "No violations", "good"],
      ["Persona", "Identity", "Verified 18+", "good"],
      ["Fingerprint", "Device", "Known device", "good"],
    ],
    timeline: [
      {
        title: "Stream scheduled",
        detail: "Announced to 9.8k subscribers",
        time: "13:30",
        state: "neutral",
      },
      {
        title: "Ingest connected",
        detail: "Mux · known encoder",
        time: "14:31",
        state: "good",
      },
      {
        title: "First frames sampled",
        detail: "Hive · no policy matches",
        time: "14:32",
        state: "good",
      },
      {
        title: "Promo link checked",
        detail: "Allow-listed merch domain",
        time: "14:32",
        state: "good",
      },
      {
        title: "Trust decision generated",
        detail: "Allow · 94% confidence · 96ms",
        time: "14:33",
        state: "decision",
      },
    ],
  },
  dec_84287: {
    id: "dec_84287",
    user: "Derek Lowe",
    action: "Messaging",
    detail: "40 DMs in 2 min",
    target: "Promo links to an off-platform site",
    decision: "REVIEW",
    confidence: 87,
    risk: 79,
    latency: "167ms",
    explanation: "The burst looks like a compromised creator account, not the creator.",
    explanationDetail:
      "A new session sent near-identical messages with off-platform payment links to mostly non-subscribers.",
    positives: [
      "Account age: 1.1 years",
      "Verified creator",
      "No prior enforcement",
    ],
    risks: [
      "40 near-identical DMs in 2 min",
      "Off-platform payment link in 38 messages",
      "New device + new IP",
      "Recipients are mostly non-subscribers",
    ],
    insight:
      "The pattern matches 23 prior compromised-creator spam waves. The device change points to takeover rather than the creator.",
    policy: "Promo & Off-Platform Solicitation",
    version: "v1.9",
    owner: "Trust & Safety",
    recommendation: "Pause DMs and hold for review",
    recommendationDetail:
      "Pause outbound DMs, remove the 38 messages with off-platform links, and challenge the current session.",
    entityAge: "1.1 years",
    location: "Lagos, NG",
    usualLocation: "Chicago, US",
    recentEvent: "New session 6 min ago",
    logic: [
      ["messages.sent_2m", ">", "25"],
      ["links.off_platform", ">", "10"],
      ["device.age_hours", "<", "24"],
      ["require_review"],
    ],
    matched: [
      ["40", "DMs · 2 min"],
      ["38", "off-platform links"],
      ["0.1 hrs", "device age"],
    ],
    evidence: [
      ["Stream", "Message velocity", "40 in 2 min", "bad"],
      ["Hive", "Link classifier", "Payment link", "bad"],
      ["Fingerprint", "Device", "New device", "warn"],
      ["Persona", "Identity", "Verified creator", "good"],
    ],
    timeline: [
      {
        title: "Login succeeded",
        detail: "New Windows device · Lagos",
        time: "15:41",
        state: "risk",
      },
      {
        title: "Payout settings viewed",
        detail: "No changes made",
        time: "15:42",
        state: "neutral",
      },
      {
        title: "DM burst started",
        detail: "40 messages · 2 min",
        time: "15:45",
        state: "risk",
      },
      {
        title: "Links classified",
        detail: "Hive · off-platform payment",
        time: "15:46",
        state: "risk",
      },
      {
        title: "Trust decision generated",
        detail: "Review · 87% confidence · 167ms",
        time: "15:46",
        state: "decision",
      },
    ],
  },
} satisfies Record<string, DecisionProfile>;

export type UserStatus = "Active" | "Restricted" | "Under review" | "Suspended";
export type CapabilityState = "Allowed" | "Limited" | "Blocked";

export type PlatformUser = {
  id: string;
  name: string;
  handle: string;
  initials: string;
  role: "Creator" | "Fan";
  status: UserStatus;
  risk: number;
  openReports: number;
  restrictions: string[];
  joined: string;
  location: string;
  verified: boolean;
  actions: string[];
  linkedAccounts: string[];
  capabilities: [string, CapabilityState, string][];
};

export const users: PlatformUser[] = [
  {
    id: "usr_1042",
    name: "Kyle Reyes",
    handle: "@kyle.r",
    initials: "KR",
    role: "Fan",
    status: "Restricted",
    risk: 88,
    openReports: 3,
    restrictions: ["DMs to @sienna.rose", "Paid messages"],
    joined: "May 2, 2026",
    location: "Phoenix, US",
    verified: true,
    actions: ["dec_84291"],
    linkedAccounts: ["@kr_alt (blocked by @sienna.rose)"],
    capabilities: [
      ["Messaging", "Limited", "Blocked from messaging @sienna.rose"],
      ["Paid messages", "Blocked", "Off for 7 days"],
      ["Subscriptions", "Allowed", "Kept active"],
      ["Comments", "Allowed", "No restrictions"],
      ["Tipping", "Allowed", "No restrictions"],
    ],
  },
  {
    id: "usr_2210",
    name: "Sienna Rose",
    handle: "@sienna.rose",
    initials: "SR",
    role: "Creator",
    status: "Active",
    risk: 9,
    openReports: 0,
    restrictions: [],
    joined: "Jan 9, 2025",
    location: "Los Angeles, US",
    verified: true,
    actions: [],
    linkedAccounts: [],
    capabilities: [
      ["Posting", "Allowed", "Verified creator"],
      ["Livestream", "Allowed", "Verified creator"],
      ["Messaging", "Allowed", "No restrictions"],
      ["Payouts", "Allowed", "Identity verified"],
    ],
  },
  {
    id: "usr_3307",
    name: "Tony Marsh",
    handle: "@tmarsh_4",
    initials: "TM",
    role: "Fan",
    status: "Suspended",
    risk: 97,
    openReports: 0,
    restrictions: ["Account suspended"],
    joined: "Dec 3, 2026",
    location: "Miami, US",
    verified: false,
    actions: ["dec_84289"],
    linkedAccounts: ["@tmarsh_3 (banned)", "@tmarsh_2 (banned)", "@tony.m (banned)"],
    capabilities: [
      ["Login", "Blocked", "Suspended for ban evasion"],
      ["Messaging", "Blocked", "Suspended"],
      ["Subscriptions", "Blocked", "Suspended"],
      ["New signups", "Blocked", "Device cluster auto-denied"],
    ],
  },
  {
    id: "usr_1876",
    name: "Derek Lowe",
    handle: "@derekloweofficial",
    initials: "DL",
    role: "Creator",
    status: "Under review",
    risk: 79,
    openReports: 1,
    restrictions: ["Outbound DMs paused"],
    joined: "Oct 30, 2025",
    location: "Chicago, US",
    verified: true,
    actions: ["dec_84287"],
    linkedAccounts: [],
    capabilities: [
      ["Messaging", "Blocked", "Outbound DMs paused pending review"],
      ["Posting", "Allowed", "No restrictions"],
      ["Livestream", "Limited", "Requires re-login on trusted device"],
      ["Payouts", "Allowed", "No changes since new session"],
    ],
  },
  {
    id: "usr_2981",
    name: "Simone Park",
    handle: "@simonepark",
    initials: "SP",
    role: "Creator",
    status: "Active",
    risk: 12,
    openReports: 0,
    restrictions: [],
    joined: "Jul 21, 2024",
    location: "Brooklyn, US",
    verified: true,
    actions: ["dec_84288"],
    linkedAccounts: [],
    capabilities: [
      ["Posting", "Allowed", "Verified creator"],
      ["Livestream", "Allowed", "Fast path, 412 clean streams"],
      ["Messaging", "Allowed", "No restrictions"],
      ["Payouts", "Allowed", "Identity verified"],
    ],
  },
  {
    id: "usr_4410",
    name: "Maya Laurent",
    handle: "@mayalaurent",
    initials: "ML",
    role: "Creator",
    status: "Active",
    risk: 7,
    openReports: 0,
    restrictions: [],
    joined: "Dec 3, 2026",
    location: "Austin, US",
    verified: true,
    actions: ["dec_84290"],
    linkedAccounts: [],
    capabilities: [
      ["Posting", "Allowed", "Approved today"],
      ["Livestream", "Allowed", "Approved today"],
      ["Messaging", "Allowed", "No restrictions"],
      ["Payouts", "Limited", "Standard 7-day hold for new creators"],
    ],
  },
  {
    id: "usr_1509",
    name: "Jordan Ellis",
    handle: "@jellis",
    initials: "JE",
    role: "Fan",
    status: "Active",
    risk: 15,
    openReports: 0,
    restrictions: [],
    joined: "Mar 14, 2025",
    location: "Atlanta, US",
    verified: true,
    actions: [],
    linkedAccounts: [],
    capabilities: [
      ["Messaging", "Allowed", "No restrictions"],
      ["Paid messages", "Allowed", "No restrictions"],
      ["Subscriptions", "Allowed", "No restrictions"],
      ["Comments", "Allowed", "No restrictions"],
    ],
  },
  {
    id: "usr_3954",
    name: "Priya Nair",
    handle: "@priyanair",
    initials: "PN",
    role: "Creator",
    status: "Restricted",
    risk: 61,
    openReports: 2,
    restrictions: ["Promo links"],
    joined: "Aug 2, 2025",
    location: "Toronto, CA",
    verified: true,
    actions: [],
    linkedAccounts: [],
    capabilities: [
      ["Posting", "Allowed", "No restrictions"],
      ["Promo links", "Blocked", "Off-platform links removed for 14 days"],
      ["Messaging", "Allowed", "No restrictions"],
      ["Payouts", "Allowed", "Identity verified"],
    ],
  },
];

import {
  ArrowUpRight,
  Ban,
  Check,
  ChevronRight,
  CircleAlert,
  Minus,
  ShieldAlert,
} from "lucide-react";
import type {
  CapabilityState,
  DecisionType,
  UserStatus,
} from "@/lib/veras-dashboard-data";

export function DecisionBadge({ value }: { value: DecisionType }) {
  const styles = {
    ALLOW: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
    REVIEW: "border-amber-400/20 bg-amber-400/10 text-amber-300",
    RESTRICT: "border-orange-400/20 bg-orange-400/10 text-orange-300",
    SUSPEND: "border-rose-400/20 bg-rose-400/10 text-rose-300",
  };
  const icons = {
    ALLOW: Check,
    REVIEW: CircleAlert,
    RESTRICT: ShieldAlert,
    SUSPEND: Ban,
  };
  const Icon = icons[value];
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-1 font-mono text-[12px] font-semibold tracking-[.08em] ${styles[value]}`}
    >
      <Icon size={11} />
      {value}
    </span>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  detail,
  action,
}: {
  eyebrow?: string;
  title: string;
  detail?: string;
  action?: string;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h2 className="text-[15px] font-semibold tracking-[-.01em]">{title}</h2>
        {detail && <p className="mt-1 text-[13px] text-[#747d8a]">{detail}</p>}
      </div>
      {action && (
        <button className="flex items-center gap-1 text-[13px] text-[#8fa2ff]">
          {action}
          <ChevronRight size={13} />
        </button>
      )}
    </div>
  );
}

export function StatusDot({ status }: { status: string }) {
  const color =
    status === "Healthy" || status === "Active"
      ? "bg-emerald-400"
      : status === "Warning" || status === "Monitor"
        ? "bg-amber-400"
        : "bg-rose-400";
  return (
    <span className="inline-flex items-center gap-2 text-[13px] text-[#c4c9d0]">
      <span
        className={`size-1.5 rounded-full ${color} ${status === "Healthy" ? "pulse-dot" : ""}`}
      />
      {status}
    </span>
  );
}

export function RiskScore({ value }: { value: number }) {
  const color =
    value >= 80
      ? "bg-rose-400"
      : value >= 50
        ? "bg-amber-400"
        : "bg-emerald-400";
  return (
    <div className="flex items-center gap-2">
      <div className="h-1 w-14 overflow-hidden rounded-full bg-[#252a32]">
        <div className={`h-full ${color}`} style={{ width: `${value}%` }} />
      </div>
      <span className="font-mono text-[13px] text-[#8d95a1]">{value}</span>
    </div>
  );
}

export function MetricTrend({ tone }: { tone: string }) {
  const styles: Record<string, string> = {
    blue: "text-[#8ea1ff]",
    red: "text-rose-300",
    amber: "text-amber-300",
    violet: "text-violet-300",
    green: "text-emerald-300",
  };
  return <ArrowUpRight size={14} className={styles[tone]} />;
}

export const signalIcon = (risk: boolean) =>
  risk ? <ShieldAlert size={13} /> : <Check size={13} />;
export const dash = <Minus size={12} />;

export function UserStatusBadge({ value }: { value: UserStatus }) {
  const styles: Record<UserStatus, string> = {
    Active: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
    "Under review": "border-amber-400/20 bg-amber-400/10 text-amber-300",
    Restricted: "border-orange-400/20 bg-orange-400/10 text-orange-300",
    Suspended: "border-rose-400/20 bg-rose-400/10 text-rose-300",
  };
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-md border px-2 py-0.5 text-[12px] font-medium ${styles[value]}`}
    >
      {value}
    </span>
  );
}

export function CapabilityBadge({ value }: { value: CapabilityState }) {
  const styles: Record<CapabilityState, string> = {
    Allowed: "text-emerald-300",
    Limited: "text-orange-300",
    Blocked: "text-rose-300",
  };
  const dots: Record<CapabilityState, string> = {
    Allowed: "bg-emerald-400",
    Limited: "bg-orange-400",
    Blocked: "bg-rose-400",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] font-medium ${styles[value]}`}
    >
      <span className={`size-1.5 rounded-full ${dots[value]}`} />
      {value}
    </span>
  );
}

/** OnlyCreators demo-tenant mark: an interlocking "oc" monogram on a coral tile. */
export function OnlyCreatorsLogo({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      role="img"
      aria-label="OnlyCreators"
    >
      <defs>
        <linearGradient id="oc-tile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff7a59" />
          <stop offset="1" stopColor="#d9467a" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#oc-tile)" />
      <circle
        cx="12.5"
        cy="16.5"
        r="5.25"
        fill="none"
        stroke="#fff"
        strokeWidth="2.6"
      />
      <path
        d="M24.6 13.1a5.25 5.25 0 1 0 0 6.8"
        fill="none"
        stroke="#fff"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M24.5 6.2l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7z"
        fill="#fff"
      />
    </svg>
  );
}

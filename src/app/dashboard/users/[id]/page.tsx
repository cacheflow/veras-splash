import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  ChevronRight,
  Flag,
  Link2,
  MapPin,
} from "lucide-react";
import {
  decisionProfiles,
  decisions,
  users,
} from "@/lib/veras-dashboard-data";
import {
  CapabilityBadge,
  DecisionBadge,
  SectionTitle,
  UserStatusBadge,
} from "@/components/veras-dashboard/ui";

export function generateStaticParams() {
  return users.map((u) => ({ id: u.id }));
}

export default async function UserDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = users.find((u) => u.id === id);
  if (!user) notFound();

  const userActions = decisions.filter((d) => user.actions.includes(d.id));
  const latest = user.actions[0]
    ? decisionProfiles[user.actions[0] as keyof typeof decisionProfiles]
    : undefined;

  return (
    <div>
      <Link
        href="/dashboard/users"
        className="mb-5 inline-flex items-center gap-1.5 text-[13px] text-[#7d8693] hover:text-white"
      >
        <ArrowLeft size={13} />
        Back to users
      </Link>

      <div className="mb-7 flex flex-col justify-between gap-4 border-b border-[#20252e] pb-6 md:flex-row md:items-end">
        <div className="flex items-center gap-4">
          <span className="grid size-12 place-items-center rounded-full border border-[#2c3441] bg-[#171c25] text-[15px] font-semibold text-[#aeb8c9]">
            {user.initials}
          </span>
          <div>
            <div className="mb-1.5 flex items-center gap-2">
              <UserStatusBadge value={user.status} />
              <span className="font-mono text-[13px] text-[#626b77]">
                {user.id}
              </span>
            </div>
            <h1 className="text-2xl font-semibold tracking-[-.035em] sm:text-[28px]">
              {user.name}
            </h1>
            <p className="mt-1 text-sm text-[#8b94a1]">
              {user.handle} · {user.role}
            </p>
          </div>
        </div>
        <div className="flex gap-6">
          <div>
            <p className="eyebrow">Open reports</p>
            <p
              className={`mt-2 text-xl font-semibold ${user.openReports > 0 ? "text-amber-300" : ""}`}
            >
              {user.openReports}
            </p>
          </div>
          <div>
            <p className="eyebrow">Risk score</p>
            <p
              className={`mt-2 text-xl font-semibold ${user.risk >= 80 ? "text-rose-300" : user.risk >= 50 ? "text-amber-300" : "text-emerald-300"}`}
            >
              {user.risk}
              <span className="text-[13px] text-[#666f7c]"> / 100</span>
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,.8fr)]">
        <div className="min-w-0 space-y-6">
          <section className="panel rounded-lg p-5">
            <SectionTitle
              eyebrow="Right now"
              title="What this user can do"
              detail="Controls currently applied to the account"
            />
            <div className="divide-y divide-[#1f242c] rounded-md border border-[#242a33]">
              {user.capabilities.map(([name, state, note]) => (
                <div
                  key={name}
                  className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:gap-4"
                >
                  <span className="w-36 text-[13px] font-medium text-[#d8dce2]">
                    {name}
                  </span>
                  <CapabilityBadge value={state} />
                  <span className="text-[13px] text-[#7d8693] sm:ml-auto sm:text-right">
                    {note}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="panel rounded-lg p-5">
            <SectionTitle
              eyebrow="History"
              title="Actions taken"
              detail="Every automated or manual action on this account"
            />
            {userActions.length === 0 ? (
              <p className="rounded-md border border-dashed border-[#2a3039] px-4 py-6 text-center text-[13px] text-[#6f7885]">
                No actions on this account yet.
              </p>
            ) : (
              <div className="space-y-2">
                {userActions.map((d) => (
                  <Link
                    key={d.id}
                    href={`/dashboard/decisions/${d.id}`}
                    className="flex items-center gap-3 rounded-md border border-[#242a33] bg-[#0d1116] p-3 transition hover:border-[#3b4659]"
                  >
                    <DecisionBadge value={d.decision} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-medium text-[#d8dce2]">
                        {d.reason}
                      </span>
                      <span className="font-mono text-[12px] text-[#66707d]">
                        {d.id} · {d.action}
                      </span>
                    </span>
                    <span className="font-mono text-[12px] text-[#7a8491]">
                      {d.time}
                    </span>
                    <ChevronRight size={14} className="text-[#5d6672]" />
                  </Link>
                ))}
              </div>
            )}
          </section>

          {latest && (
            <section className="panel rounded-lg p-5">
              <SectionTitle
                eyebrow="Timeline"
                title="What happened"
                detail="Reports, activity and actions on this account"
              />
              <div className="relative space-y-4 pl-5">
                <span className="absolute left-[5px] top-1 h-[calc(100%-8px)] w-px bg-[#252b34]" />
                {latest.timeline.map((e) => (
                  <div key={e.title + e.time} className="relative">
                    <span
                      className={`absolute -left-5 top-1 size-[11px] rounded-full border-2 border-[#0d1015] ${e.state === "risk" ? "bg-rose-400" : e.state === "good" ? "bg-emerald-400" : e.state === "decision" ? "bg-amber-300" : "bg-[#555e6b]"}`}
                    />
                    <div className="flex justify-between gap-4">
                      <p className="text-[13px] font-medium text-[#d8dce2]">
                        {e.title}
                      </p>
                      <span className="font-mono text-[12px] text-[#66707d]">
                        {e.time}
                      </span>
                    </div>
                    <p className="text-[13px] text-[#7d8693]">{e.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="min-w-0 space-y-6">
          <section className="panel rounded-lg p-5">
            <SectionTitle eyebrow="Profile" title="About this user" />
            <div className="space-y-3 text-[13px]">
              {(
                [
                  [CalendarDays, "Joined", user.joined],
                  [MapPin, "Location", user.location],
                  [
                    BadgeCheck,
                    "Identity",
                    user.verified ? "Verified" : "Not verified",
                  ],
                  [Flag, "Open reports", String(user.openReports)],
                ] as const
              ).map(([Icon, label, value]) => (
                <div key={label} className="flex items-center gap-2.5">
                  <Icon size={13} className="text-[#697485]" />
                  <span className="text-[#737c89]">{label}</span>
                  <span className="ml-auto text-[#b5bbc4]">{value}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="panel rounded-lg p-5">
            <SectionTitle
              eyebrow="Ban evasion"
              title="Linked accounts"
              detail="Shared device, payment or identity"
            />
            {user.linkedAccounts.length === 0 ? (
              <p className="text-[13px] text-[#6f7885]">No linked accounts.</p>
            ) : (
              <div className="space-y-2">
                {user.linkedAccounts.map((a) => (
                  <div
                    key={a}
                    className="flex items-center gap-2.5 rounded-md border border-[#242a33] bg-[#0d1116] px-3 py-2.5 text-[13px] text-[#c1c6ce]"
                  >
                    <Link2 size={13} className="text-rose-300" />
                    {a}
                  </div>
                ))}
              </div>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}

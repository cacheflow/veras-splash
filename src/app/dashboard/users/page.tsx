import Link from "next/link";
import { ChevronRight, Search, SlidersHorizontal } from "lucide-react";
import { users } from "@/lib/veras-dashboard-data";
import {
  RiskScore,
  SectionTitle,
  UserStatusBadge,
} from "@/components/veras-dashboard/ui";

export default function UsersPage() {
  const count = (status: string) =>
    users.filter((u) => u.status === status).length;
  const openReports = users.reduce((sum, u) => sum + u.openReports, 0);

  return (
    <div>
      <div className="mb-7">
        <h1 className="text-[28px] font-semibold tracking-[-.035em]">Users</h1>
        <p className="mt-2 max-w-2xl text-sm text-[#8b94a1]">
          Every fan and creator, what they can do right now, and why.
        </p>
      </div>

      <section className="mb-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-[#20252e] bg-[#20252e] xl:grid-cols-4">
        {[
          ["Restricted", String(count("Restricted")), "Some features limited"],
          ["Under review", String(count("Under review")), "Waiting on your team"],
          ["Suspended", String(count("Suspended")), "Can't log in"],
          ["Open reports", String(openReports), "Across all users"],
        ].map(([label, value, detail]) => (
          <div key={label} className="bg-[#0d1015] p-4">
            <p className="text-[13px] font-medium text-[#8b94a1]">{label}</p>
            <p className="mt-3 text-[23px] font-semibold tracking-[-.04em]">
              {value}
            </p>
            <p className="mt-1 font-mono text-[12px] text-[#697381]">
              {detail}
            </p>
          </div>
        ))}
      </section>

      <div className="panel mb-5 flex flex-col gap-3 rounded-lg p-3 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center gap-2 rounded-md border border-[#272d36] bg-[#090c10] px-3 py-2 text-[13px] text-[#6d7683]">
          <Search size={14} />
          Search by name, handle or user ID
        </div>
        <button className="flex items-center gap-2 rounded-md border border-[#272d36] px-3 py-2 text-[13px] text-white">
          <SlidersHorizontal size={13} />
          All statuses
        </button>
      </div>

      <section className="panel overflow-hidden rounded-lg">
        <div className="border-b border-[#20252e] p-4 sm:px-5">
          <SectionTitle
            eyebrow="OnlyCreators"
            title="All users"
            detail="Fans and creators, riskiest first"
          />
        </div>
        <ul className="divide-y divide-[#1c2129] md:hidden">
          {[...users]
            .sort((a, b) => b.risk - a.risk)
            .map((u) => (
              <li key={u.id}>
                <Link
                  href={`/dashboard/users/${u.id}`}
                  className="block px-4 py-4 active:bg-[#6c8cff]/[.06]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="grid size-9 shrink-0 place-items-center rounded-full border border-[#2c3441] bg-[#171c25] text-[13px] font-semibold text-[#aeb8c9]">
                        {u.initials}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-[14px] font-medium text-[#e2e5e9]">
                          {u.name}
                        </span>
                        <span className="block truncate text-[13px] text-[#8b94a1]">
                          {u.handle} · {u.role}
                        </span>
                      </span>
                    </div>
                    <UserStatusBadge value={u.status} />
                  </div>
                  {u.restrictions.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {u.restrictions.map((r) => (
                        <span
                          key={r}
                          className="rounded-md border border-[#29313c] bg-[#11161d] px-2 py-0.5 text-[12px] text-[#b5bcc6]"
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-2.5 flex items-center justify-between gap-3">
                    <RiskScore value={u.risk} />
                    <span
                      className={`text-[13px] ${u.openReports > 0 ? "text-amber-300" : "text-[#7a8491]"}`}
                    >
                      {u.openReports} open{" "}
                      {u.openReports === 1 ? "report" : "reports"}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
        </ul>
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[880px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#20252e] bg-white/[.012] text-[13px] uppercase tracking-[.08em] text-[#626b78]">
                <th className="px-5 py-3 font-medium">User</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Risk</th>
                <th className="px-4 py-3 font-medium">Open reports</th>
                <th className="px-4 py-3 font-medium">Active restrictions</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {[...users]
                .sort((a, b) => b.risk - a.risk)
                .map((u) => (
                  <tr
                    key={u.id}
                    className="group border-b border-[#1c2129] text-[13px] transition last:border-0 hover:bg-[#6c8cff]/[.035]"
                  >
                    <td className="px-5 py-4">
                      <Link
                        href={`/dashboard/users/${u.id}`}
                        className="flex items-center gap-2.5"
                      >
                        <span className="grid size-8 place-items-center rounded-full border border-[#2c3441] bg-[#171c25] text-[13px] font-semibold text-[#aeb8c9]">
                          {u.initials}
                        </span>
                        <span>
                          <span className="block text-[13px] font-medium text-[#e2e5e9]">
                            {u.name}
                          </span>
                          <span className="font-mono text-[13px] text-[#66707d]">
                            {u.handle}
                          </span>
                        </span>
                      </Link>
                    </td>
                    <td className="px-4 text-[#b1b7c0]">{u.role}</td>
                    <td className="px-4">
                      <UserStatusBadge value={u.status} />
                    </td>
                    <td className="px-4">
                      <RiskScore value={u.risk} />
                    </td>
                    <td
                      className={`px-4 font-mono ${u.openReports > 0 ? "text-amber-300" : "text-[#7a8491]"}`}
                    >
                      {u.openReports}
                    </td>
                    <td className="px-4">
                      {u.restrictions.length === 0 ? (
                        <span className="text-[#5d6672]">None</span>
                      ) : (
                        <div className="flex flex-wrap gap-1.5">
                          {u.restrictions.map((r) => (
                            <span
                              key={r}
                              className="whitespace-nowrap rounded-md border border-[#29313c] bg-[#11161d] px-2 py-0.5 text-[12px] text-[#b5bcc6]"
                            >
                              {r}
                            </span>
                          ))}
                        </div>
                      )}
                    </td>
                    <td className="px-4">
                      <Link
                        href={`/dashboard/users/${u.id}`}
                        aria-label={`Open ${u.name}`}
                      >
                        <ChevronRight size={14} className="text-[#5d6672]" />
                      </Link>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

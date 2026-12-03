"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Bell,
  Bot,
  Boxes,
  ChevronDown,
  CircleHelp,
  FileSliders,
  LayoutDashboard,
  Menu,
  PlugZap,
  Search,
  Settings,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { decisions, tenant, users } from "@/lib/veras-dashboard-data";
import { OnlyCreatorsLogo } from "@/components/veras-dashboard/ui";

const nav = [
  { href: "/dashboard", label: "Decisions", icon: LayoutDashboard },
  { href: "/dashboard/users", label: "Users", icon: Users },
  { href: "/dashboard/policies", label: "Policies", icon: FileSliders },
  { href: "/dashboard/integrations", label: "Integrations", icon: PlugZap },
  { href: "/dashboard/copilot", label: "Trust Copilot", icon: Bot },
];

const viewer = { name: "Lex Alexander", initials: "LA", role: "Admin" };

const sections: Record<string, string> = {
  decisions: "Decisions",
  users: "Users",
  policies: "Policies",
  integrations: "Integrations",
  copilot: "Trust Copilot",
  vendors: "Vendors",
};

function breadcrumbs(pathname: string) {
  const [, , section, detail] = pathname.split("/");
  if (!section) return [{ label: "Decisions" }];
  const label = sections[section] ?? section;
  const href = section === "decisions" ? "/dashboard" : `/dashboard/${section}`;
  if (!detail) return [{ label }];
  const name =
    section === "users"
      ? users.find((u) => u.id === detail)?.name
      : section === "decisions"
        ? decisions.find((d) => d.id === detail)?.user
        : undefined;
  return [{ label, href }, { label: name ?? detail }];
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const crumbs: { label: string; href?: string }[] = breadcrumbs(pathname);
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[232px_1fr]">
      {open && (
        <button
          aria-label="Close navigation"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 bg-black/70 lg:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[272px] flex-col lg:w-[232px] border-r border-[#20252e] bg-[#090b0f]/98 transition-transform lg:sticky lg:top-0 lg:h-screen ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="flex h-16 items-center gap-1 border-b border-[#20252e] px-3">
          <button
            aria-label={`Switch workspace (current: ${tenant.name})`}
            className="flex min-w-0 flex-1 items-center gap-2.5 rounded-md p-2 text-left hover:bg-white/[.035]"
          >
            <span className="shrink-0">
              <OnlyCreatorsLogo size={28} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[14px] font-semibold tracking-[-.01em] text-[#f0f2f5]">
                {tenant.name}
              </span>
              <span className="block truncate text-[12px] text-[#717986]">
                {tenant.environment}
              </span>
            </span>
            <ChevronDown size={14} className="shrink-0 text-[#646d79]" />
          </button>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close navigation"
            className="grid size-11 shrink-0 place-items-center rounded-md text-[#7f8999] hover:bg-white/5 lg:hidden"
          >
            <X size={18} />
          </button>
        </div>
        <nav className="flex-1 px-3 py-5">
          <div className="space-y-1">
            {nav.map((item) => {
              const active =
                item.href === "/dashboard"
                  ? pathname === "/dashboard" ||
                    pathname.startsWith("/dashboard/decisions")
                  : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-active={active}
                  onClick={() => setOpen(false)}
                  className={`dashboard-nav-link group flex items-center gap-3 rounded-md px-3 py-2.5 text-[13px] font-medium transition ${active ? "bg-[#6c8cff]/12 shadow-[inset_2px_0_0_#6c8cff]" : "hover:bg-white/[.035]"}`}
                >
                  <Icon size={16} />
                  {item.label}
                  {item.label === "Trust Copilot" && (
                    <span className="ml-auto rounded bg-[#6c8cff]/15 px-1.5 py-0.5 font-mono text-[13px] text-[#91a4ff]">
                      BETA
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
          <p className="eyebrow mb-3 mt-8 px-3">Observe</p>
          <div className="space-y-1 text-[13px]">
            <span className="flex items-center gap-3 px-3 py-2.5 text-[#6f7784]">
              <Activity size={16} />
              Signal activity
            </span>

          </div>
        </nav>
        <div className="border-t border-[#20252e] p-3">
          <button className="flex w-full items-center gap-3 rounded-md p-2 text-left hover:bg-white/[.035]">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#222938] text-[12px] font-semibold text-[#bdc8ef]">
              {viewer.initials}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-medium">
                {viewer.name}
              </span>
              <span className="block truncate text-[12px] text-[#717986]">
                {viewer.role}
              </span>
            </span>
            <ChevronDown size={14} className="shrink-0 text-[#646d79]" />
          </button>
          <Link
            href="/"
            className="mt-1 block px-2 py-1.5 text-[12px] text-[#555e6b] hover:text-[#9aa2ad]"
          >
            Veras · Docs
          </Link>
        </div>
      </aside>
      <div className="min-w-0">
        <header className="sticky top-0 z-20 flex h-16 items-center border-b border-[#20252e] bg-[#080a0d]/90 px-4 backdrop-blur-xl sm:px-6">
          <button
            onClick={() => setOpen(true)}
            aria-label="Open navigation"
            className="-ml-2 mr-1 grid size-11 place-items-center rounded-md text-[#8b93a1] hover:bg-white/5 lg:hidden"
          >
            <Menu size={22} />
          </button>
          <div className="flex min-w-0 items-center gap-2 lg:hidden">
            <span className="shrink-0">
              <OnlyCreatorsLogo size={22} />
            </span>
            <span className="truncate text-[14px] font-medium text-[#d8dce2]">
              {tenant.name}
            </span>
          </div>
          <div className="hidden min-w-0 items-center gap-2 text-[13px] lg:flex">
            {crumbs.map((c, i) => (
              <span key={c.label} className="flex min-w-0 items-center gap-2">
                {i > 0 && <span className="text-[#3c424c]">/</span>}
                {c.href ? (
                  <Link
                    href={c.href}
                    className="truncate text-[#7d8694] hover:text-white"
                  >
                    {c.label}
                  </Link>
                ) : (
                  <span className="truncate text-[#d8dce2]">{c.label}</span>
                )}
              </span>
            ))}
          </div>
          <div className="ml-auto flex shrink-0 items-center gap-1.5 pl-2">
            <button
              aria-label="Search"
              className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-md border border-[#252b34] bg-[#0f1217] px-2.5 text-[13px] text-[#727b88] sm:h-8 sm:w-48 sm:justify-start"
            >
              <Search size={14} />
              <span className="hidden sm:block">Search decisions…</span>
              <kbd className="ml-auto hidden font-mono text-[13px] sm:block">
                ⌘K
              </kbd>
            </button>
            <button
              aria-label="Help"
              className="hidden size-8 place-items-center sm:grid rounded-md text-[#777f8c] hover:bg-white/5"
            >
              <CircleHelp size={16} />
            </button>
            <button
              aria-label="Notifications"
              className="relative grid size-11 place-items-center rounded-md sm:size-8 text-[#777f8c] hover:bg-white/5"
            >
              <Bell size={16} />
              <span className="absolute right-3 top-3 size-1.5 rounded-full bg-[#ff667d] sm:right-1.5 sm:top-1.5" />
            </button>
            <button
              aria-label="Settings"
              className="hidden size-8 place-items-center sm:grid rounded-md text-[#777f8c] hover:bg-white/5"
            >
              <Settings size={16} />
            </button>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1500px] p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

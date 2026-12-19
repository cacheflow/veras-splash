import type { Metadata } from "next";
import { AppShell } from "@/components/veras-dashboard/app-shell";
import "./dashboard.css";

export const metadata: Metadata = {
  title: "Product preview | Veras",
  description: "Explore behavioral policies, findings and enforcement decisions in Veras with sample data.",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="veras-dashboard">
      <AppShell>{children}</AppShell>
    </div>
  );
}

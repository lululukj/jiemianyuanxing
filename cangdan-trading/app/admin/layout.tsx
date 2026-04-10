import { DashboardShell } from "@/components/dashboard-shell";
import { WorkspaceHeader } from "@/components/workspace-header";
import { adminNav } from "@/lib/nav";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-full flex-col">
      <WorkspaceHeader title="运营后台" />
      <DashboardShell title="运营" nav={adminNav}>
        {children}
      </DashboardShell>
    </div>
  );
}

import { DashboardShell } from "@/components/dashboard-shell";
import { WorkspaceHeader } from "@/components/workspace-header";
import { warehouseNav } from "@/lib/nav";

export default function WarehouseLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-full flex-col">
      <WorkspaceHeader title="仓储协同" />
      <DashboardShell title="仓储" nav={warehouseNav}>
        {children}
      </DashboardShell>
    </div>
  );
}

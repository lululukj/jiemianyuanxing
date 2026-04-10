import { DashboardShell } from "@/components/dashboard-shell";
import { WorkspaceHeader } from "@/components/workspace-header";
import { receiptConsoleNav } from "@/lib/nav";

export default function ReceiptConsoleLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-full flex-col">
      <WorkspaceHeader title="仓单后台管理" />
      <DashboardShell title="仓单后台" nav={receiptConsoleNav}>
        {children}
      </DashboardShell>
    </div>
  );
}

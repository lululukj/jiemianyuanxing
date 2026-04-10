import { DashboardShell } from "@/components/dashboard-shell";
import { WorkspaceHeader } from "@/components/workspace-header";
import { sellerNav } from "@/lib/nav";

export default function SellerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-full flex-col">
      <WorkspaceHeader title="供应商工作台" />
      <DashboardShell title="供应商" nav={sellerNav}>
        {children}
      </DashboardShell>
    </div>
  );
}

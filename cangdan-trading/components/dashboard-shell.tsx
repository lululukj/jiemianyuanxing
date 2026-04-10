import type { NavItem } from "@/lib/nav";
import { DashboardNav } from "@/components/dashboard-nav";

type DashboardShellProps = {
  title: string;
  nav: NavItem[];
  children: React.ReactNode;
};

export function DashboardShell({ title, nav, children }: DashboardShellProps) {
  return (
    <div className="flex min-h-[calc(100vh-3rem)] flex-col bg-[#F8FAFC] md:flex-row">
      <aside className="w-full shrink-0 border-b border-slate-200 bg-white md:w-56 md:border-b-0 md:border-r">
        <div className="p-4">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-[#FF9D00]">群兴集团</p>
          <p className="mt-1 text-xs font-medium text-slate-500">{title}</p>
          <DashboardNav nav={nav} />
        </div>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

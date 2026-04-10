import Link from "next/link";

type WorkspaceHeaderProps = {
  title: string;
  homeHref?: string;
};

export function WorkspaceHeader({ title, homeHref = "/" }: WorkspaceHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex h-12 max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Link href={homeHref} className="shrink-0 leading-tight">
            <span className="block text-[10px] font-medium uppercase tracking-wide text-[#FF9D00]">
              群兴集团
            </span>
            <span className="block text-sm font-bold text-[#0F172A]">仓单管理</span>
          </Link>
          <span className="hidden text-slate-300 sm:inline">|</span>
          <span className="truncate text-sm text-slate-600">{title}</span>
        </div>
        <Link
          href="/"
          className="shrink-0 text-sm font-medium text-[#FF9D00] transition hover:text-[#e68a00]"
        >
          回到主页
        </Link>
      </div>
    </header>
  );
}

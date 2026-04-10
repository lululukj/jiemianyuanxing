import Link from "next/link";
import { BackToHomeLink } from "@/components/back-to-home-link";
import { portalNav } from "@/lib/nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 shrink-0 items-center gap-3">
          <Link href="/" className="shrink-0">
            <span className="block text-[10px] font-medium uppercase tracking-wider text-[#F5A623]">
              群兴集团
            </span>
            <span className="mt-0.5 block text-sm font-bold leading-tight text-[#0F172A]">
              仓单管理 · 拍卖平台
            </span>
          </Link>
          <BackToHomeLink className="hidden shrink-0 text-sm font-medium text-slate-600 transition hover:text-[#F5A623] sm:inline" />
        </div>
        <nav className="hidden flex-1 flex-wrap items-center gap-x-5 gap-y-1 text-sm text-slate-600 md:flex">
          {portalNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-[#F5A623]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1.5 text-sm sm:gap-2">
          <Link
            href="/receipt-console"
            className="hidden rounded-lg px-2 py-1.5 font-medium text-[#0F172A] transition hover:bg-amber-50 hover:text-[#b45309] sm:inline"
          >
            仓单后台
          </Link>
          <Link
            href="/seller"
            className="hidden rounded-lg px-2 py-1.5 text-slate-600 transition hover:bg-slate-100 hover:text-[#0F172A] sm:inline"
          >
            供应商工作台
          </Link>
          <Link
            href="/orders"
            className="hidden rounded-lg px-2 py-1.5 text-slate-600 transition hover:bg-slate-100 sm:inline"
          >
            我的订单
          </Link>
          <Link
            href="/account"
            className="rounded-lg px-2 py-1.5 text-slate-600 transition hover:bg-slate-100"
          >
            账户
          </Link>
          <Link
            href="/login"
            className="rounded-lg px-3 py-1.5 text-[#0F172A] ring-1 ring-slate-200 transition hover:bg-slate-50"
          >
            登录
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-[#F5A623] px-3 py-1.5 font-medium text-[#1A1D2E] transition hover:bg-[#e09420]"
          >
            注册
          </Link>
        </div>
      </div>
      <nav className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-100 px-4 py-2 text-xs text-slate-600 md:hidden">
        <BackToHomeLink className="font-medium text-[#F5A623]" />
        {portalNav.map((item) => (
          <Link key={item.href} href={item.href} className="hover:text-[#F5A623]">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

import Link from "next/link";

const navMain = [
  { href: "/", label: "首页" },
  { href: "/products", label: "商品" },
  { href: "/points-mall", label: "积分" },
  { href: "/member", label: "会员" },
];

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-col bg-zinc-50 text-zinc-900">
      <div className="bg-amber-900 px-4 py-2 text-center text-xs text-amber-50 md:text-sm">
        <span className="font-medium">公告</span>
        <span className="mx-2 hidden text-amber-200/90 md:inline">|</span>
        <span className="block md:inline">
          春季鞋服上新：会员专享价叠积分抵现，部分门店支持自提（演示数据）
        </span>
      </div>
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 md:h-16 md:gap-6">
          <Link
            href="/"
            className="shrink-0 text-sm font-semibold tracking-tight text-amber-700 md:text-base"
          >
            会员优选商城
          </Link>
          <div className="hidden min-w-0 flex-1 md:block">
            <div className="relative mx-auto max-w-md">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                type="search"
                readOnly
                placeholder="搜索商品、品牌、权益…"
                className="w-full rounded-full border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-4 text-sm outline-none ring-amber-500/30 placeholder:text-zinc-400 focus:border-amber-400 focus:ring-2"
              />
            </div>
          </div>
          <nav className="ml-auto hidden items-center gap-1 md:flex">
            <Link
              href="/"
              className="rounded-full px-3 py-1.5 text-sm text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900"
            >
              首页
            </Link>
            <Link
              href="/products"
              className="rounded-full px-3 py-1.5 text-sm text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900"
            >
              商品
            </Link>
            <Link
              href="/points-mall"
              className="rounded-full px-3 py-1.5 text-sm text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900"
            >
              积分商城
            </Link>
            <Link
              href="/member"
              className="rounded-full px-3 py-1.5 text-sm text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900"
            >
              会员中心
            </Link>
            <Link
              href="/cart"
              className="ml-2 inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-sm font-medium text-amber-900 transition hover:bg-amber-100"
            >
              购物车
            </Link>
          </nav>
          <Link
            href="/cart"
            className="inline-flex h-9 items-center justify-center rounded-full border border-zinc-200 bg-white px-3 text-sm font-medium text-zinc-800 md:hidden"
          >
            购物车
          </Link>
        </div>
        <div className="border-t border-zinc-100 px-4 pb-3 pt-2 md:hidden">
          <div className="relative">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              readOnly
              placeholder="搜索商品…"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2.5 pl-9 pr-3 text-sm outline-none ring-amber-500/30 focus:border-amber-400 focus:ring-2"
            />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-4 pb-24 md:py-8 md:pb-10">
        {children}
      </main>

      <footer className="hidden border-t border-zinc-200 bg-white md:block">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <div className="grid gap-8 text-sm text-zinc-600 md:grid-cols-4">
            <div>
              <p className="font-semibold text-zinc-900">购物指南</p>
              <ul className="mt-3 space-y-2">
                <li>
                  <span className="cursor-default hover:text-amber-800">尺码说明</span>
                </li>
                <li>
                  <span className="cursor-default hover:text-amber-800">退换货政策</span>
                </li>
                <li>
                  <span className="cursor-default hover:text-amber-800">配送与自提</span>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-zinc-900">会员服务</p>
              <ul className="mt-3 space-y-2">
                <li>
                  <span className="cursor-default hover:text-amber-800">成长值规则</span>
                </li>
                <li>
                  <span className="cursor-default hover:text-amber-800">积分抵现说明</span>
                </li>
                <li>
                  <span className="cursor-default hover:text-amber-800">等级权益对照</span>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-zinc-900">关于我们</p>
              <ul className="mt-3 space-y-2">
                <li>
                  <span className="cursor-default hover:text-amber-800">品牌故事</span>
                </li>
                <li>
                  <span className="cursor-default hover:text-amber-800">门店查询</span>
                </li>
                <li>
                  <span className="cursor-default hover:text-amber-800">联系客服</span>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-zinc-900">关注我们</p>
              <p className="mt-3 text-xs leading-relaxed text-zinc-500">
                微信公众号 / 小程序同名（演示）
                <br />
                客服热线：400-000-0000
              </p>
            </div>
          </div>
          <p className="mt-8 border-t border-zinc-100 pt-6 text-center text-xs text-zinc-500">
            会员权益以实际规则为准 · 演示界面数据均为模拟 · © 2026 Demo Mall
          </p>
        </div>
      </footer>

      <nav
        className="fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
        aria-label="主导航"
      >
        <div className="mx-auto flex max-w-lg justify-between gap-0 px-2 pt-1">
          {navMain.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex min-w-0 flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-medium text-zinc-600 active:text-amber-800"
            >
              <span className="text-[10px] font-semibold text-zinc-400">{item.label.slice(0, 1)}</span>
              {item.label}
            </Link>
          ))}
          <Link
            href="/cart"
            className="flex min-w-0 flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-medium text-zinc-600 active:text-amber-800"
          >
            <span className="text-[10px] font-semibold text-zinc-400">购</span>
            购物车
          </Link>
        </div>
      </nav>
    </div>
  );
}

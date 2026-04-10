"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navGroups } from "@/lib/nav";

const RESERVED_MEMBER_SEGMENTS = new Set([
  "points",
  "tier-rules",
  "tags",
  "invite",
  "review",
  "add",
]);

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";

  if (href === "/members/invite") {
    return (
      pathname === "/members/invite" || pathname.startsWith("/members/invite/")
    );
  }

  if (href === "/members/review") {
    return (
      pathname === "/members/review" || pathname.startsWith("/members/review/")
    );
  }

  if (href === "/members") {
    if (pathname === "/members") return true;
    const m = pathname.match(/^\/members\/([^/]+)$/);
    if (m && !RESERVED_MEMBER_SEGMENTS.has(m[1])) return true;
    return false;
  }

  if (href === "/orders") {
    if (pathname === "/orders") return true;
    if (pathname.startsWith("/orders/") && !pathname.startsWith("/orders/after-sales"))
      return true;
    return false;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

function ShellNavItem({
  href,
  label,
  sectionTitle,
}: {
  href: string;
  label: string;
  /** 分组下仅一项时：整块可点，避免灰字标题不可点 */
  sectionTitle?: string | null;
}) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const active = mounted && isActive(pathname, href);

  const base =
    "block rounded-lg px-3 py-2 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2";
  const activeCls =
    "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900";
  const idleCls =
    "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800";

  if (sectionTitle) {
    return (
      <Link
        href={href}
        className={`${base} ${active ? activeCls : idleCls}`}
        prefetch
      >
        <span
          className={`mb-0.5 block text-xs font-medium uppercase tracking-wider ${
            active
              ? "text-white/75 dark:text-zinc-500"
              : "text-zinc-400 dark:text-zinc-500"
          }`}
        >
          {sectionTitle}
        </span>
        <span
          className={`block font-medium ${
            active ? "" : "text-zinc-800 dark:text-zinc-200"
          }`}
        >
          {label}
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={`${base} ${active ? activeCls : idleCls}`}
      prefetch
    >
      {label}
    </Link>
  );
}

function NavGroupBlock({
  title,
  items,
}: {
  title: string | null;
  items: { label: string; href: string }[];
}) {
  if (!title) {
    const item = items[0];
    if (!item) return null;
    return <ShellNavItem key={item.href} href={item.href} label={item.label} />;
  }

  if (items.length === 1) {
    const item = items[0]!;
    return (
      <ShellNavItem
        key={item.href}
        href={item.href}
        label={item.label}
        sectionTitle={title}
      />
    );
  }

  return (
    <div className="space-y-1">
      <p className="mb-1 px-3 text-xs font-medium uppercase tracking-wider text-zinc-400">
        {title}
      </p>
      <div className="space-y-0.5">
        {items.map((item) => (
          <ShellNavItem key={item.href} href={item.href} label={item.label} />
        ))}
      </div>
    </div>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <aside className="relative z-20 flex w-64 shrink-0 flex-col border-r border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="border-b border-zinc-200 px-4 py-4 dark:border-zinc-800">
          <Link href="/" className="font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            会员商城后台
          </Link>
          <p className="mt-1 text-xs text-zinc-500">运营 · 订单 · 积分 · 营销 · 数据</p>
        </div>
        <nav className="flex-1 space-y-4 overflow-y-auto p-3">
          {navGroups.map((group) => (
            <NavGroupBlock
              key={group.title ?? "root"}
              title={group.title}
              items={group.items}
            />
          ))}
        </nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-zinc-200 bg-white/90 px-6 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/90">
          <span className="text-sm text-zinc-500">
            演示数据 · 接口联调时可替换为真实 API
          </span>
          <div className="flex items-center gap-3 text-sm">
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-amber-800 dark:bg-amber-950 dark:text-amber-200">
              运营专员
            </span>
          </div>
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}

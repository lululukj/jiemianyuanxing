"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/lib/nav";

function resolveActiveHref(pathname: string, nav: NavItem[]) {
  const sorted = [...nav].sort((a, b) => b.href.length - a.href.length);
  return sorted.find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
  )?.href;
}

export function DashboardNav({ nav }: { nav: NavItem[] }) {
  const pathnameFromHook = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const pathnameForResolve = mounted ? pathnameFromHook : "";
  const activeHref = resolveActiveHref(pathnameForResolve, nav);

  return (
    <nav className="mt-3 flex flex-col gap-1 text-sm">
      {nav.map((item) => {
        const active = item.href === activeHref;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-lg px-2 py-1.5 transition ${
              active
                ? "bg-[#0F172A] font-medium text-white"
                : "text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

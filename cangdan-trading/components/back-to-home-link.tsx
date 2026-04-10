"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type BackToHomeLinkProps = {
  className?: string;
  /** 在此路径下不显示（默认首页 `/`） */
  hideWhenPath?: string;
};

/**
 * 门户首页为 `/`；在工作区子域同样回到该门户首页。
 */
export function BackToHomeLink({
  className = "text-sm font-medium text-[#0F172A] transition hover:text-[#F5A623]",
  hideWhenPath = "/",
}: BackToHomeLinkProps) {
  const pathname = usePathname();
  if (pathname === hideWhenPath) return null;
  return (
    <Link href="/" className={className}>
      回到主页
    </Link>
  );
}

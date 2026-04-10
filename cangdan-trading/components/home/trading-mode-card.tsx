import Link from "next/link";
import type { ReactNode } from "react";

type TradingModeCardProps = {
  href: string;
  title: string;
  description: string;
  icon: ReactNode;
};

export function TradingModeCard({ href, title, description, icon }: TradingModeCardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition hover:border-[#F5A623]/40 hover:shadow-md"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F5A623] text-white shadow-sm transition group-hover:bg-[#e09420]">
        <span className="h-7 w-7 [&>svg]:h-full [&>svg]:w-full [&>svg]:stroke-white">{icon}</span>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-[#0F172A]">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{description}</p>
      <span className="mt-4 text-sm font-medium text-[#F5A623]">了解更多 →</span>
    </Link>
  );
}

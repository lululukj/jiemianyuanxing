"use client";

import Link from "next/link";
import { ClientOnly } from "@/components/client-only";
import { CountdownTimer } from "@/components/home/countdown-timer";
import { IconBulk, IconUsersSmall, IconWarehouse } from "@/components/home/icons";

export type AuctionCardData = {
  id: string;
  href: string;
  whCode: string;
  category: string;
  tag: string;
  hot?: boolean;
  /** 专场主标题，如「运动鞋换季清仓专场」 */
  headline: string;
  currentBid: string;
  participants: number;
  lotCount: number;
  endAt: number;
  location: string;
};

export function AuctionCard({
  href,
  whCode,
  category,
  tag,
  hot,
  headline,
  currentBid,
  participants,
  lotCount,
  endAt,
  location,
}: Omit<AuctionCardData, "id">) {
  return (
    <div className="flex flex-col rounded-2xl border border-white/10 bg-[#121520]/80 p-5 shadow-lg backdrop-blur-sm transition hover:bg-[#121520]">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-mono text-xs font-medium text-slate-400">{whCode}</p>
          <p className="mt-0.5 text-[11px] uppercase tracking-wide text-slate-500">{category}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {hot ? (
            <span className="rounded-full bg-red-500 px-2 py-0.5 text-xs font-medium text-white">
              Hot
            </span>
          ) : null}
          <span className="rounded-full border border-white/15 px-2 py-0.5 text-xs text-slate-300">
            {tag}
          </span>
        </div>
      </div>

      <h3 className="mt-4 text-lg font-bold leading-snug text-white">{headline}</h3>

      <div className="mt-5">
        <p className="text-xs text-slate-400">当前出价</p>
        <p className="mt-1 text-2xl font-bold tracking-tight text-[#F5A623]">{currentBid}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-5 text-xs text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <IconUsersSmall className="h-4 w-4 text-slate-500" />
          参拍 {participants} 人
        </span>
        <span className="inline-flex items-center gap-1.5">
          <IconBulk className="h-4 w-4 text-slate-500" />
          数量 {lotCount} 件
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-white/10 pt-4">
        <div>
          <span className="block text-xs text-slate-400">剩余时间</span>
          <div className="mt-1 text-lg font-semibold text-red-400">
            <ClientOnly
              fallback={
                <span className="font-mono tabular-nums tracking-tight text-red-400">--:--:--</span>
              }
            >
              <CountdownTimer endAt={endAt} className="text-red-400" />
            </ClientOnly>
          </div>
        </div>
      </div>

      <Link
        href={href}
        className="mt-4 flex w-full items-center justify-center rounded-xl bg-[#F5A623] py-3 text-sm font-semibold text-[#1A1D2E] transition hover:bg-[#e09420]"
      >
        立即出价
      </Link>

      <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
        <IconWarehouse className="h-3.5 w-3.5 shrink-0 text-slate-500" />
        <span>{location}</span>
      </div>
    </div>
  );
}

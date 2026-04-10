"use client";

import { useState } from "react";
import Link from "next/link";
import { formatInt } from "@/lib/format";
import { BENEFIT_CARDS, MOCK_USER, POINTS_EVENTS } from "@/lib/mock-data";

const tabs = [
  { id: "overview", label: "概览" },
  { id: "points", label: "积分明细" },
  { id: "growth", label: "成长值" },
  { id: "benefits", label: "权益包" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function MemberPage() {
  const [tab, setTab] = useState<TabId>("overview");
  const pct = Math.min(100, Math.round((MOCK_USER.growth / MOCK_USER.growthNext) * 100));
  const need = MOCK_USER.growthNext - MOCK_USER.growth;

  return (
    <div>
      <div className="flex flex-col gap-2 border-b border-zinc-200 pb-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 md:text-2xl">会员中心</h1>
          <p className="text-sm text-zinc-500">集团会员档案首页 · 积分 / 成长 / 权益一站式</p>
        </div>
        <Link href="/" className="text-sm font-medium text-amber-800 hover:underline">
          返回首页
        </Link>
      </div>

      <div className="mt-4 flex gap-1 overflow-x-auto rounded-xl bg-zinc-100/80 p-1 md:mt-6 md:inline-flex">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition ${
              tab === t.id
                ? "bg-white text-amber-900 shadow-sm"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <div className="mt-6 space-y-4">
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
            {[
              { label: "我的订单", sub: "待发货 1", href: "#" },
              { label: "优惠券", sub: "3 张可用", href: "#" },
              { label: "浏览足迹", sub: "最近 12 条", href: "#" },
              { label: "在线客服", sub: "9:00–22:00", href: "#" },
            ].map((x) => (
              <Link
                key={x.label}
                href={x.href}
                className="rounded-2xl border border-zinc-200 bg-white p-4 text-center shadow-sm transition hover:border-amber-200"
              >
                <p className="text-sm font-semibold text-zinc-900">{x.label}</p>
                <p className="mt-1 text-xs text-zinc-500">{x.sub}</p>
              </Link>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
          <section className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50 to-white p-5">
            <p className="text-sm text-amber-900/80">当前等级</p>
            <p className="mt-1 text-2xl font-bold text-zinc-900">{MOCK_USER.level}会员</p>
            <p className="mt-2 text-sm text-zinc-600">
              成长值 {formatInt(MOCK_USER.growth)} / {formatInt(MOCK_USER.growthNext)}
            </p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
              <div
                className="h-full rounded-full bg-amber-500"
                style={{ width: `${pct}%` }}
              />
            </div>
          </section>
          <section className="rounded-2xl border border-zinc-200 bg-white p-5">
            <p className="text-sm font-medium text-zinc-900">可用积分</p>
            <p className="mt-2 text-3xl font-bold tabular-nums text-amber-800">
              {formatInt(MOCK_USER.points)}
            </p>
            <Link
              href="/points-mall"
              className="mt-4 inline-block text-sm font-medium text-amber-800 hover:underline"
            >
              去积分商城兑换
            </Link>
          </section>
          </div>
        </div>
      )}

      {tab === "points" && (
        <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-4 md:p-6">
          <h2 className="text-sm font-semibold text-zinc-900">积分明细</h2>
          <p className="mt-1 text-xs text-zinc-500">时间线展示：获取与消耗</p>
          <ul className="relative mt-6 space-y-0 border-l-2 border-amber-200 pl-6">
            {POINTS_EVENTS.map((e) => (
              <li key={e.id} className="relative pb-8 last:pb-0">
                <span className="absolute -left-[9px] top-1.5 h-3 w-3 rounded-full border-2 border-amber-500 bg-white" />
                <p className="text-sm font-medium text-zinc-900">{e.title}</p>
                <p className="text-xs text-zinc-500">{e.at}</p>
                <p
                  className={`mt-1 text-sm font-semibold tabular-nums ${
                    e.type === "earn" ? "text-emerald-700" : "text-rose-600"
                  }`}
                >
                  {e.type === "earn" ? "+" : ""}
                  {e.amount}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {tab === "growth" && (
        <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-4 md:p-6">
          <h2 className="text-sm font-semibold text-zinc-900">成长值详情</h2>
          <p className="mt-3 text-sm text-zinc-600">
            距离「{MOCK_USER.growthLevelName}」还差 <strong>{need}</strong> 成长值。
          </p>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-zinc-100">
            <div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-6 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">加速策略</p>
            <ul className="space-y-2 text-sm text-zinc-700">
              <li className="rounded-xl bg-zinc-50 px-3 py-2">完成每周任务包，额外 +200 成长值</li>
              <li className="rounded-xl bg-zinc-50 px-3 py-2">指定品类实付满 299 元，成长值 ×1.2</li>
              <li className="rounded-xl bg-zinc-50 px-3 py-2">生日月首单双倍成长值（上限 500）</li>
            </ul>
          </div>
          <div className="mt-8 overflow-x-auto rounded-xl border border-zinc-200">
            <table className="w-full min-w-[280px] text-left text-sm">
              <thead className="bg-zinc-50 text-xs text-zinc-600">
                <tr>
                  <th className="px-3 py-2 font-medium">等级里程碑（演示）</th>
                  <th className="px-3 py-2 font-medium">成长值</th>
                  <th className="px-3 py-2 font-medium">解锁权益摘要</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                <tr>
                  <td className="px-3 py-2">白银</td>
                  <td className="px-3 py-2 tabular-nums">5,000</td>
                  <td className="px-3 py-2 text-zinc-600">免邮券每月 +1</td>
                </tr>
                <tr>
                  <td className="px-3 py-2">黄金</td>
                  <td className="px-3 py-2 tabular-nums">12,000</td>
                  <td className="px-3 py-2 text-zinc-600">专属客服 + 会员价</td>
                </tr>
                <tr>
                  <td className="px-3 py-2">铂金</td>
                  <td className="px-3 py-2 tabular-nums">20,000</td>
                  <td className="px-3 py-2 text-zinc-600">线下活动 + 隐藏款优先</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {tab === "benefits" && (
        <section className="mt-6">
          <h2 className="text-sm font-semibold text-zinc-900">我的权益包</h2>
          <p className="mt-1 text-xs text-zinc-500">卡片式展示已解锁与待解锁礼遇</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFIT_CARDS.map((b) => (
              <div
                key={b.title}
                className={`rounded-2xl border p-4 ${
                  b.unlocked
                    ? "border-amber-200 bg-gradient-to-b from-amber-50/80 to-white"
                    : "border-dashed border-zinc-200 bg-zinc-50/50 opacity-80"
                }`}
              >
                <p className="font-semibold text-zinc-900">{b.title}</p>
                <p className="mt-1 text-xs text-zinc-600">{b.desc}</p>
                <p className="mt-3 text-[11px] font-medium text-amber-800">
                  {b.unlocked ? "已解锁" : "升级解锁"}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

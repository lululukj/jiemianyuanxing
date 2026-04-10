"use client";

import { useState } from "react";
import { PageHeader } from "@/components/admin/page-header";

const tabs = [
  { id: "coupon", label: "卡券" },
  { id: "points", label: "多倍积分活动" },
  { id: "flash", label: "限时购 / 秒杀" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function MarketingPage() {
  const [tab, setTab] = useState<TabId>("coupon");

  return (
    <>
      <PageHeader
        title="卡券 / 促销管理"
        description="商城活动引擎：券适用范围、多倍积分日、按会员等级的限时购提前入场。"
        actions={
          <button
            type="button"
            className="rounded-lg bg-zinc-900 px-3 py-2 text-sm text-white dark:bg-zinc-100 dark:text-zinc-900"
          >
            新建
          </button>
        }
      />

      <div className="mb-4 flex gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-800">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              tab === t.id
                ? "bg-white text-zinc-900 shadow dark:bg-zinc-900 dark:text-zinc-50"
                : "text-zinc-600 dark:text-zinc-400"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "coupon" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold">新建优惠券</h2>
            <label className="mt-3 block text-xs text-zinc-500">券名称</label>
            <input
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
              placeholder="如：满200 减 30"
            />
            <label className="mt-3 block text-xs text-zinc-500">适用范围</label>
            <select className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800">
              <option>仅商城实物</option>
              <option>仅积分兑换商品</option>
              <option>全品类（实物 + 虚拟 + 券类）</option>
            </select>
            <label className="mt-3 block text-xs text-zinc-500">面额 / 折扣规则</label>
            <input
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
              placeholder="JSON 或表单扩展位"
            />
            <label className="mt-3 block text-xs text-zinc-500">发放总量 / 每人限领</label>
            <div className="mt-1 flex gap-2">
              <input
                type="number"
                className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
                placeholder="总量"
              />
              <input
                type="number"
                className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
                placeholder="限领"
              />
            </div>
            <button
              type="button"
              className="mt-4 w-full rounded-lg bg-zinc-900 py-2 text-sm text-white dark:bg-zinc-100 dark:text-zinc-900"
            >
              保存草稿
            </button>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold">进行中活动（示例）</h2>
            <ul className="mt-3 space-y-3 text-sm">
              <li className="rounded-lg border border-zinc-100 p-3 dark:border-zinc-800">
                <div className="font-medium">春享 · 满减券</div>
                <p className="mt-1 text-xs text-zinc-500">范围：仅商城实物 · 剩余 1,240 张</p>
              </li>
              <li className="rounded-lg border border-zinc-100 p-3 dark:border-zinc-800">
                <div className="font-medium">积分专场9折券</div>
                <p className="mt-1 text-xs text-zinc-500">范围：仅积分兑换商品</p>
              </li>
            </ul>
          </div>
        </div>
      )}

      {tab === "points" && (
        <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold">多倍积分日</h2>
          <p className="mt-1 text-xs text-zinc-500">
            例：每月 8 日全场消费积分 ×5（可与会员等级倍率叠算策略在引擎配置）。
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs text-zinc-500">循环规则</label>
              <select className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800">
                <option>每月固定日</option>
                <option>每周固定星期</option>
                <option>自定义日期区间</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-zinc-500">倍率</label>
              <input
                type="number"
                step="0.1"
                defaultValue={5}
                className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-500">每月日期（示例：8）</label>
              <input
                type="number"
                defaultValue={8}
                className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-500">适用场景</label>
              <select className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800">
                <option>商城订单实付金额</option>
                <option>含积分抵现部分（按配置）</option>
              </select>
            </div>
          </div>
          <button
            type="button"
            className="mt-4 rounded-lg bg-zinc-900 px-4 py-2 text-sm text-white dark:bg-zinc-100 dark:text-zinc-900"
          >
            启用活动
          </button>
        </div>
      )}

      {tab === "flash" && (
        <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold">限时购 / 秒杀配置</h2>
          <p className="mt-1 text-xs text-zinc-500">
            为高级会员配置提前入场时间，例如金卡提前 1 小时开抢。
          </p>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <div>
              <label className="block text-xs text-zinc-500">活动名称</label>
              <input
                className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
                placeholder="如：周末秒杀场"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-500">正式开售时间</label>
              <input
                type="datetime-local"
                className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
              />
            </div>
            <div className="lg:col-span-2">
              <label className="block text-xs text-zinc-500">等级提前量</label>
              <div className="mt-2 space-y-2 rounded-lg border border-zinc-100 p-3 dark:border-zinc-800">
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="w-24 text-zinc-600 dark:text-zinc-400">金卡 Lv5</span>
                  <input
                    type="number"
                    defaultValue={60}
                    className="w-24 rounded border border-zinc-200 px-2 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-800"
                  />
                  <span className="text-zinc-500">分钟</span>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="w-24 text-zinc-600 dark:text-zinc-400">银卡 Lv3</span>
                  <input
                    type="number"
                    defaultValue={30}
                    className="w-24 rounded border border-zinc-200 px-2 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-800"
                  />
                  <span className="text-zinc-500">分钟</span>
                </div>
              </div>
            </div>
          </div>
          <button
            type="button"
            className="mt-4 rounded-lg border border-zinc-300 px-4 py-2 text-sm dark:border-zinc-600"
          >
            预览会员侧展示
          </button>
        </div>
      )}
    </>
  );
}

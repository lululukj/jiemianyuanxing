"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PointsSlider } from "@/components/ui/PointsSlider";
import type { Coupon } from "@/lib/mock-data";
import { COUPONS } from "@/lib/mock-data";

const baseSubtotal = 717;
const memberOff = 36;
const maxPointsYuan = 85;

const kindLabel: Record<Coupon["kind"], string> = {
  platform: "平台券",
  category: "品类券",
  member: "会员专享券",
};

const yen = "\u00A5";

/** 演示订单行商品 */
const ORDER_PREVIEW_LINES = [
  { name: "男子复古慢跑鞋", spec: "黑色 / 42", qty: 1, price: 499 },
  { name: "专业跑步袜礼盒（5双装）", spec: "混色", qty: 2, price: 109 },
];

export function CheckoutClient() {
  const [pointsYuan, setPointsYuan] = useState(35);
  const [couponId, setCouponId] = useState<string | null>("c1");
  const [prepaid, setPrepaid] = useState(100);
  const [payWechat, setPayWechat] = useState(true);

  const couponOff = useMemo(() => COUPONS.find((c) => c.id === couponId)?.offYuan ?? 0, [couponId]);

  const afterPoints = Math.max(0, baseSubtotal - memberOff - pointsYuan - couponOff);
  const thirdParty = Math.max(0, afterPoints - prepaid);

  const grouped = useMemo(() => {
    const g: Record<Coupon["kind"], Coupon[]> = { platform: [], category: [], member: [] };
    for (const c of COUPONS) g[c.kind].push(c);
    return g;
  }, []);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px] lg:items-start">
      <div className="space-y-6">
        <section className="rounded-2xl border border-zinc-200 bg-white p-4 md:p-6">
          <h2 className="text-sm font-semibold text-zinc-900">收货信息</h2>
          <p className="mt-2 text-sm text-zinc-600">
            陈晨 · 138****0000
            <br />
            上海市浦东新区××路88 号××室
          </p>
          <button type="button" className="mt-3 text-sm font-medium text-amber-800 hover:underline">
            更换地址
          </button>
        </section>

        <section className="rounded-2xl border border-zinc-200 bg-white p-4 md:p-6">
          <h2 className="text-sm font-semibold text-zinc-900">积分抵扣</h2>
          <p className="mt-1 text-xs text-zinc-500">滑动调整本单使用积分折算金额，余额与应付联动更新。</p>
          <div className="mt-4">
            <PointsSlider
              label="本单积分抵现"
              maxYuan={maxPointsYuan}
              valueYuan={pointsYuan}
              onChangeYuan={setPointsYuan}
            />
          </div>
          <p className="mt-3 text-sm text-zinc-700">
            抵扣后应付（未计预付卡）：{" "}
            <span className="font-semibold text-amber-800">
              {yen}
              {baseSubtotal - memberOff - pointsYuan - couponOff}
            </span>
          </p>
        </section>

        <section className="rounded-2xl border border-zinc-200 bg-white p-4 md:p-6">
          <h2 className="text-sm font-semibold text-zinc-900">优惠券</h2>
          <p className="mt-1 text-xs text-zinc-500">按平台 / 品类 / 会员专享分组选择，可单选示意。</p>
          <div className="mt-4 space-y-4">
            {(Object.keys(grouped) as Coupon["kind"][]).map((kind) => (
              <div key={kind}>
                <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                  {kindLabel[kind]}
                </p>
                <div className="mt-2 space-y-2">
                  {grouped[kind].map((c) => (
                    <label
                      key={c.id}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 ${
                        couponId === c.id
                          ? "border-amber-400 bg-amber-50/50"
                          : "border-zinc-200 bg-zinc-50/50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="coupon"
                        checked={couponId === c.id}
                        onChange={() => setCouponId(c.id)}
                        className="mt-1 accent-amber-600"
                      />
                      <div>
                        <p className="text-sm font-medium text-zinc-900">{c.name}</p>
                        <p className="text-xs text-zinc-500">
                          减 {yen}
                          {c.offYuan}
                          {c.threshold > 0 ? ` · 满${yen}${c.threshold}可用` : ""}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-zinc-200 bg-white p-4 md:p-6">
          <h2 className="text-sm font-semibold text-zinc-900">预付卡 / 礼品卡 + 三方支付</h2>
          <p className="mt-1 text-xs text-zinc-500">支持组合支付：预付余额优先扣减，剩余走微信 / 支付宝。</p>
          <div className="mt-4 space-y-3">
            <label className="flex items-center justify-between gap-3 text-sm">
              <span className="text-zinc-700">使用预付余额</span>
              <input
                type="number"
                min={0}
                max={afterPoints}
                value={prepaid}
                onChange={(e) => setPrepaid(Number(e.target.value))}
                className="w-28 rounded-lg border border-zinc-200 px-2 py-1 text-right tabular-nums"
              />
            </label>
            <label className="flex items-center gap-2 text-sm text-zinc-700">
              <input
                type="checkbox"
                checked={payWechat}
                onChange={(e) => setPayWechat(e.target.checked)}
                className="accent-amber-600"
              />
              微信支付（剩余 {yen}
              {thirdParty}）
            </label>
          </div>
        </section>
      </div>

      <aside className="rounded-2xl border border-amber-200/80 bg-gradient-to-b from-amber-50 to-white p-4 shadow-sm md:p-6 lg:sticky lg:top-24">
        <h2 className="text-sm font-semibold text-zinc-900">结算明细</h2>
        <div className="mt-3 space-y-3 border-b border-amber-100 pb-4">
          <p className="text-xs font-medium text-zinc-500">商品清单（演示）</p>
          {ORDER_PREVIEW_LINES.map((line) => (
            <div key={line.name} className="flex gap-3 text-sm">
              <div className="h-14 w-14 shrink-0 rounded-lg bg-gradient-to-br from-zinc-100 to-zinc-200" />
              <div className="min-w-0 flex-1">
                <p className="font-medium text-zinc-900">{line.name}</p>
                <p className="text-xs text-zinc-500">{line.spec}</p>
                <p className="mt-1 text-zinc-600">
                  <span className="text-zinc-400">×{line.qty}</span>
                  <span className="ml-2 tabular-nums">
                    {yen}
                    {line.price * line.qty}
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>
        <ul className="mt-4 space-y-2 text-sm">
          <li className="flex justify-between text-zinc-600">
            <span>商品总额</span>
            <span>¥{baseSubtotal}</span>
          </li>
          <li className="flex justify-between text-zinc-600">
            <span>− 会员优惠</span>
            <span className="text-emerald-700">−¥{memberOff}</span>
          </li>
          <li className="flex justify-between text-zinc-600">
            <span>− 积分抵扣</span>
            <span className="text-emerald-700">−¥{pointsYuan}</span>
          </li>
          <li className="flex justify-between text-zinc-600">
            <span>− 优惠券</span>
            <span className="text-emerald-700">−¥{couponOff}</span>
          </li>
          <li className="flex justify-between border-t border-amber-100 pt-2 font-semibold text-zinc-900">
            <span>应付合计</span>
            <span className="text-amber-900">¥{afterPoints}</span>
          </li>
          <li className="flex justify-between text-xs text-zinc-500">
            <span>其中预付卡</span>
            <span>¥{Math.min(prepaid, afterPoints)}</span>
          </li>
          <li className="flex justify-between text-xs text-zinc-500">
            <span>微信 / 支付宝</span>
            <span>¥{thirdParty}</span>
          </li>
        </ul>
        <button
          type="button"
          className="mt-4 w-full rounded-xl bg-amber-600 py-3 text-sm font-semibold text-white"
        >
          提交订单（演示）
        </button>
        <Link href="/cart" className="mt-3 block text-center text-sm text-amber-900 hover:underline">
          返回购物车
        </Link>
      </aside>
    </div>
  );
}

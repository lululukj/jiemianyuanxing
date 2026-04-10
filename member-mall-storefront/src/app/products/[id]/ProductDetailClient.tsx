"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { MemberLevel, Product } from "@/lib/mock-data";
import { LEVEL_ORDER, memberPriceForUser } from "@/lib/mock-data";
import { PointsSlider } from "@/components/ui/PointsSlider";

type Props = {
  product: Product;
  userLevel: MemberLevel;
};

export function ProductDetailClient({ product, userLevel }: Props) {
  const [benefitsOpen, setBenefitsOpen] = useState(false);
  const maxDeduction = product.maxPointsDeductionYuan;
  const [pointsUse, setPointsUse] = useState(Math.min(20, maxDeduction));

  const memberPrice = memberPriceForUser(product, userLevel);

  const levelRows = useMemo(
    () =>
      LEVEL_ORDER.map((lv) => ({
        level: lv,
        price: memberPriceForUser(product, lv),
        cap: product.maxPointsDeductionYuan,
      })),
    [product],
  );

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setBenefitsOpen(true)}
          className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-900 md:text-sm"
        >
          {userLevel}会员
          <span className="text-zinc-400" aria-hidden>
            ›
          </span>
        </button>
        <span className="text-xs text-zinc-500">点按查看各等级价格对比</span>
      </div>

      <div className="mt-4">
        <PointsSlider
          label="积分抵扣（本单）"
          maxYuan={maxDeduction}
          valueYuan={pointsUse}
          onChangeYuan={setPointsUse}
          hint="实际规则以结算页为准，单笔订单积分抵扣不超过应付金额的约定比例。"
        />
      </div>

      <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 md:p-4">
        <p className="text-sm font-medium text-emerald-900">高等级会员 · 到货提醒</p>
        <p className="mt-1 text-xs text-emerald-800/90">
          库存紧张时，铂金/黄金会员将优先收到补货通知与专属客服跟进。
        </p>
        <button
          type="button"
          className="mt-3 w-full rounded-lg bg-emerald-700 py-2.5 text-sm font-medium text-white md:w-auto md:px-6"
        >
          订阅补货通知
        </button>
      </div>

      {benefitsOpen ? (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/45 p-0 md:items-center md:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="benefits-title"
        >
          <div className="max-h-[85vh] w-full overflow-auto rounded-t-2xl bg-white p-4 shadow-xl md:max-w-lg md:rounded-2xl">
            <div className="flex items-start justify-between gap-2">
              <h2 id="benefits-title" className="text-base font-semibold text-zinc-900">
                各等级会员价对比
              </h2>
              <button
                type="button"
                onClick={() => setBenefitsOpen(false)}
                className="rounded-full p-1 text-zinc-500 hover:bg-zinc-100"
                aria-label="关闭"
              >
                ×
              </button>
            </div>
            <p className="mt-1 text-xs text-zinc-500">{product.title}</p>
            <div className="mt-4 overflow-x-auto rounded-lg border border-zinc-200">
              <table className="w-full min-w-[280px] text-left text-sm">
                <thead className="bg-zinc-50 text-xs text-zinc-600">
                  <tr>
                    <th className="px-3 py-2 font-medium">等级</th>
                    <th className="px-3 py-2 font-medium">会员价</th>
                    <th className="px-3 py-2 font-medium">积分抵扣上限</th>
                  </tr>
                </thead>
                <tbody>
                  {levelRows.map((row) => (
                    <tr
                      key={row.level}
                      className={
                        row.level === userLevel
                          ? "bg-amber-50/80 font-medium text-amber-950"
                          : "border-t border-zinc-100"
                      }
                    >
                      <td className="px-3 py-2">{row.level}</td>
                      <td className="px-3 py-2">¥{row.price}</td>
                      <td className="px-3 py-2">¥{row.cap}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-zinc-500">
              当前登录为「{userLevel}」，本商品会员价 {"\u00A5"}
              {memberPrice}。
            </p>
            <Link
              href="/member"
              className="mt-4 block w-full rounded-xl bg-amber-600 py-3 text-center text-sm font-medium text-white"
              onClick={() => setBenefitsOpen(false)}
            >
              去会员中心加速升级
            </Link>
          </div>
        </div>
      ) : null}
    </>
  );
}

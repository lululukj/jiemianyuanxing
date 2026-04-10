import Link from "next/link";
import { MOCK_USER, memberPriceForUser, PRODUCTS } from "@/lib/mock-data";

const lineItems = [
  { productId: "1", qty: 1 },
  { productId: "4", qty: 2 },
];

export default function CartPage() {
  const subtotal = lineItems.reduce((sum, line) => {
    const p = PRODUCTS.find((x) => x.id === line.productId)!;
    return sum + memberPriceForUser(p, MOCK_USER.level) * line.qty;
  }, 0);

  const memberDiscount = 36;
  const pointsDeduction = 20;
  const couponOff = 15;
  const finalAmount = Math.max(0, subtotal - memberDiscount - pointsDeduction - couponOff);
  const yen = "\u00A5";

  return (
    <div>
      <h1 className="text-xl font-bold text-zinc-900 md:text-2xl">购物车</h1>
      <p className="mt-1 text-sm text-zinc-500">金额拆解 · 风控校验示意</p>

      <div className="mt-6 space-y-4">
        {lineItems.map((line) => {
          const p = PRODUCTS.find((x) => x.id === line.productId)!;
          const price = memberPriceForUser(p, MOCK_USER.level);
          return (
            <div
              key={line.productId}
              className="flex gap-3 rounded-2xl border border-zinc-200 bg-white p-3 md:gap-4 md:p-4"
            >
              <div className="h-24 w-24 shrink-0 rounded-xl bg-gradient-to-br from-zinc-100 to-zinc-200 md:h-28 md:w-28" />
              <div className="min-w-0 flex-1">
                <h2 className="font-semibold text-zinc-900">{p.title}</h2>
                <p className="text-xs text-zinc-500">
                  {line.productId === "4" ? "混色 / 均码" : "黑色 / 42"} · 演示规格
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  会员价 {yen}
                  {price} / 件
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 py-1 pl-1 pr-2">
                    <button
                      type="button"
                      className="rounded-md bg-white px-2 py-1 text-sm text-zinc-600"
                      aria-label="减少"
                    >
                      −
                    </button>
                    <span className="min-w-[2ch] text-center text-sm tabular-nums">{line.qty}</span>
                    <button
                      type="button"
                      className="rounded-md bg-white px-2 py-1 text-sm text-zinc-600"
                      aria-label="增加"
                    >
                      +
                    </button>
                  </div>
                  <button type="button" className="text-xs text-zinc-500 hover:text-rose-600">
                    删除
                  </button>
                </div>
                <p className="mt-2 text-sm font-medium text-amber-800">
                  小计 {yen}
                  {(price * line.qty).toFixed(0)}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-4 md:p-5">
        <h2 className="text-sm font-semibold text-zinc-900">凑单与留言（演示）</h2>
        <label className="mt-3 block text-xs text-zinc-500">
          礼品包装 / 贺卡留言
          <input
            type="text"
            readOnly
            placeholder="可填写祝福语，最多 50 字（演示）"
            className="mt-1 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-700"
          />
        </label>
        <div className="mt-3 flex flex-wrap gap-4 text-sm text-zinc-600">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="accent-amber-600" readOnly />
            使用环保袋
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" className="accent-amber-600" readOnly />
            需要发票
          </label>
        </div>
      </section>

      <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-sm text-emerald-900">
        <p className="font-medium">配送说明（演示）</p>
        <p className="mt-1 text-xs text-emerald-800/90">
          现货订单预计 48 小时内发货；偏远地区可能加 1～2 天。满 99 元享免邮（与会员免邮券叠加规则以结算页为准）。
        </p>
      </div>

      <section className="mt-8 rounded-2xl border border-rose-200 bg-rose-50/60 p-4 md:p-5">
        <h2 className="text-sm font-semibold text-rose-900 md:text-base">失效商品池</h2>
        <p className="mt-1 text-xs text-rose-800/90 md:text-sm">
          以下商品因会员等级变更，原专享价已失效，已为您单独归类并说明原因。
        </p>
        <div className="mt-3 rounded-xl border border-rose-100 bg-white/80 p-3">
          <p className="font-medium text-zinc-900">智能手环运动版</p>
          <p className="mt-1 text-xs text-rose-700">
            原因：昨日等级由「铂金」调整为「黄金」，铂金隐藏补贴价不再适用。您可选择按新会员价重新加入购物车或移除。
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              className="rounded-lg bg-rose-700 px-3 py-1.5 text-xs font-medium text-white"
            >
              使用新价结算
            </button>
            <button
              type="button"
              className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-700"
            >
              移除
            </button>
          </div>
        </div>
      </section>

      <aside className="mt-8 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm md:sticky md:top-24 md:float-right md:ml-8 md:w-96 md:p-6">
        <h2 className="text-sm font-semibold text-zinc-900">金额拆解</h2>
        <ul className="mt-3 space-y-2 text-sm">
          <li className="flex justify-between text-zinc-600">
            <span>商品总额（会员价）</span>
            <span className="tabular-nums text-zinc-900">
              {yen}
              {subtotal}
            </span>
          </li>
          <li className="flex justify-between text-zinc-600">
            <span>− 会员立减/活动</span>
            <span className="tabular-nums text-emerald-700">
              −{yen}
              {memberDiscount}
            </span>
          </li>
          <li className="flex justify-between text-zinc-600">
            <span>− 积分抵扣</span>
            <span className="tabular-nums text-emerald-700">
              −{yen}
              {pointsDeduction}
            </span>
          </li>
          <li className="flex justify-between text-zinc-600">
            <span>− 优惠券</span>
            <span className="tabular-nums text-emerald-700">
              −{yen}
              {couponOff}
            </span>
          </li>
          <li className="flex justify-between border-t border-zinc-100 pt-2 text-base font-bold text-zinc-900">
            <span>应付</span>
            <span className="tabular-nums text-amber-800">
              {yen}
              {finalAmount}
            </span>
          </li>
        </ul>
        <Link
          href="/checkout"
          className="mt-4 block w-full rounded-xl bg-amber-600 py-3 text-center text-sm font-semibold text-white"
        >
          去结算
        </Link>
      </aside>
      <div className="clear-both" />
    </div>
  );
}

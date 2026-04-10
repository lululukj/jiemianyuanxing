import Link from "next/link";
import { formatInt } from "@/lib/format";
import { MOCK_USER } from "@/lib/mock-data";

const purePointsItems = [
  { name: "视频年度会员兑换码", pts: 8800, tag: "虚拟 · 即时" },
  { name: "精品挂耳咖啡 10 包", pts: 1200, tag: "实物 · 物流" },
  { name: "品牌香薰礼盒", pts: 5600, tag: "实物 · 物流" },
  { name: "品牌定制帆布袋", pts: 3200, tag: "实物 · 物流" },
  { name: "咖啡门店中杯券 ×2", pts: 1600, tag: "虚拟 · 到店" },
];

const hybridItems = [
  { name: "智能手表 SE", pts: 5000, cash: 399, ref: "¥1299 参考价" },
  { name: "行李箱20 寸", pts: 2000, cash: 159, ref: "¥459 参考价" },
  { name: "无线耳机 Lite", pts: 3500, cash: 99, ref: "¥299 参考价" },
];

const records = [
  { id: "1", name: "咖啡券（电子）", status: "已发放 · 券码已短信推送", type: "虚拟" },
  { id: "2", name: "春日礼盒", status: "运输中 · 顺丰 SF1234***", type: "实物" },
  { id: "3", name: "帆布袋", status: "已完成 · 已签收", type: "实物" },
  { id: "4", name: "积分抽奖资格", status: "已消耗 · 未中奖", type: "活动" },
];

const FAQ = [
  {
    q: "积分会过期吗？",
    a: "演示说明：可在「会员中心-积分明细」查看有效期策略（此处为占位文案）。",
  },
  {
    q: "兑换后能否退换？",
    a: "虚拟券一般不支持退换；实物未发货前可尝试联系客服（演示）。",
  },
  {
    q: "积分+现金订单如何开票？",
    a: "按实付现金部分开具发票，具体抬头在订单完成后申请（演示）。",
  },
];

export default function PointsMallPage() {
  return (
    <div className="space-y-8 md:space-y-10">
      <div className="flex flex-col gap-3 rounded-2xl border border-amber-200/80 bg-gradient-to-r from-amber-50 to-orange-50 p-4 md:flex-row md:items-center md:justify-between md:p-6">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 md:text-2xl">积分商城</h1>
          <p className="mt-1 text-sm text-zinc-600">纯积分兑换 · 积分加钱购 · 兑换记录</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-zinc-500">当前可用积分</p>
          <p className="text-2xl font-bold tabular-nums text-amber-900">
            {formatInt(MOCK_USER.points)}
          </p>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 bg-white p-4 text-center shadow-sm">
          <p className="text-2xl font-bold text-amber-800">12</p>
          <p className="mt-1 text-xs text-zinc-500">本周可兑商品（演示）</p>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-4 text-center shadow-sm">
          <p className="text-2xl font-bold text-amber-800">3.2万+</p>
          <p className="mt-1 text-xs text-zinc-500">累计兑换人次（演示）</p>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-4 text-center shadow-sm">
          <p className="text-2xl font-bold text-amber-800">48h</p>
          <p className="mt-1 text-xs text-zinc-500">实物平均发货（演示）</p>
        </div>
      </div>

      <section>
        <h2 className="text-lg font-semibold text-zinc-900">纯积分兑换</h2>
        <p className="text-sm text-zinc-500">热门虚拟权益与实物好礼，全额积分支付</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {purePointsItems.map((item) => (
            <div
              key={item.name}
              className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"
            >
              <div className="aspect-[16/10] rounded-xl bg-gradient-to-br from-zinc-100 to-zinc-200" />
              <h3 className="mt-3 font-semibold text-zinc-900">{item.name}</h3>
              <p className="text-xs text-zinc-500">{item.tag}</p>
              <p className="mt-2 text-lg font-bold text-amber-800">{formatInt(item.pts)} 分</p>
              <button
                type="button"
                className="mt-3 rounded-xl bg-amber-600 py-2.5 text-sm font-medium text-white"
              >
                立即兑换
              </button>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-zinc-900">积分 + 现金</h2>
        <p className="text-sm text-zinc-500">以积分补贴低价入手高价值商品</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {hybridItems.map((item) => (
            <div
              key={item.name}
              className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm md:flex-row md:gap-4"
            >
              <div className="aspect-video w-full rounded-xl bg-gradient-to-br from-amber-100 to-zinc-100 md:aspect-square md:w-40 md:shrink-0" />
              <div className="mt-3 flex flex-1 flex-col md:mt-0">
                <h3 className="font-semibold text-zinc-900">{item.name}</h3>
                <p className="text-xs text-zinc-500">{item.ref}</p>
                <div className="mt-auto pt-3">
                  <p className="text-sm text-zinc-600">
                    <span className="font-semibold text-amber-800">{formatInt(item.pts)} 分</span>
                    <span className="mx-1">+</span>
                    <span className="font-bold text-zinc-900">¥{item.cash}</span>
                  </p>
                  <button
                    type="button"
                    className="mt-2 w-full rounded-xl border border-amber-600 py-2.5 text-sm font-semibold text-amber-800 md:w-auto md:px-6"
                  >
                    立即购买
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-white p-4 md:p-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <h2 className="text-lg font-semibold text-zinc-900">兑换记录</h2>
          <Link href="/member" className="text-sm font-medium text-amber-800 hover:underline">
            会员中心查看更多
          </Link>
        </div>
        <ul className="mt-4 divide-y divide-zinc-100">
          {records.map((r) => (
            <li
              key={r.id}
              className="flex flex-col gap-1 py-4 first:pt-0 md:flex-row md:items-center md:justify-between"
            >
              <div>
                <p className="font-medium text-zinc-900">{r.name}</p>
                <p className="text-xs text-zinc-500">{r.type}</p>
              </div>
              <p className="text-sm text-zinc-600">{r.status}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/80 p-4 md:p-6">
        <h2 className="text-sm font-semibold text-zinc-900 md:text-base">常见问题</h2>
        <dl className="mt-4 space-y-4">
          {FAQ.map((item) => (
            <div key={item.q}>
              <dt className="font-medium text-zinc-800">{item.q}</dt>
              <dd className="mt-1 text-sm text-zinc-600">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

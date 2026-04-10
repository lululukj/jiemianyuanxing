import Link from "next/link";
import { PageFrame } from "@/components/page-frame";
import { buyerOrders } from "@/lib/demo-data";

const tabs = ["待付款", "待交割", "已完成", "售后"];

export default function BuyerOrdersPage() {
  return (
    <PageFrame
      title="我的订单（买家）"
      description="关联仓单、成交价、保证金抵扣、费用与物流单号。"
      wide
    >
      <div className="flex flex-wrap gap-2 border-b border-zinc-200 pb-4 dark:border-zinc-800">
        {tabs.map((t) => (
          <button
            key={t}
            type="button"
            className="rounded-full border border-zinc-200 px-3 py-1 text-sm dark:border-zinc-700"
          >
            {t}
          </button>
        ))}
      </div>
      <ul className="mt-6 space-y-3">
        {buyerOrders.map((o) => (
          <li
            key={o.id}
            className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/40"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-medium text-zinc-900 dark:text-zinc-100">订单 {o.id}</p>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {o.summary} · {o.amount} · {o.status}
                </p>
              </div>
              <Link href={`/orders/${o.id}`} className="text-sm font-medium underline">
                详情
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </PageFrame>
  );
}

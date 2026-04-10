import Link from "next/link";
import { PageFrame } from "@/components/page-frame";
import { sellerSalesRows } from "@/lib/demo-data";

export default function SellerSalesPage() {
  return (
    <PageFrame
      title="销售与成交订单"
      description="待交割、待收款、已完成；关联出库与结算（演示数据）。"
      wide
    >
      <ul className="space-y-3">
        {sellerSalesRows.map((row) => (
          <li
            key={row.id}
            className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/40"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-medium">销售单 {row.id}</p>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{row.line}</p>
              </div>
              <Link href={`/orders/${row.linkOrder}`} className="text-sm underline">
                关联买家订单
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </PageFrame>
  );
}

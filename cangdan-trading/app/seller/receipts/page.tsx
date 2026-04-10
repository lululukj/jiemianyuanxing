import Link from "next/link";
import { PageFrame } from "@/components/page-frame";
import { sellerReceipts } from "@/lib/demo-data";

const states = ["待入库", "待质检", "待上架", "交易中", "已成交", "已交割", "已取消"];

export default function SellerReceiptsPage() {
  return (
    <PageFrame
      title="我的仓单"
      description="状态机：待入库 → 待质检 → 待上架 → 交易中 → 已成交 → 已交割。"
      wide
      actions={
        <Link
          href="/seller/receipts/new"
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          新建登记
        </Link>
      }
    >
      <div className="flex flex-wrap gap-2">
        {states.map((s) => (
          <span
            key={s}
            className="rounded-full border border-zinc-200 px-3 py-1 text-xs dark:border-zinc-700"
          >
            {s}
          </span>
        ))}
      </div>
      <ul className="mt-6 space-y-3">
        {sellerReceipts.map((r) => (
          <li
            key={r.id}
            className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/40"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-medium">
                  仓单 {r.code}
                </p>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  状态：{r.state} · {r.qty}
                </p>
              </div>
              <Link href={`/seller/receipts/${r.id}`} className="text-sm font-medium underline">
                详情
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </PageFrame>
  );
}

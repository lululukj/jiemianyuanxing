import Link from "next/link";
import { PageFrame } from "@/components/page-frame";
import { fixedPriceProducts } from "@/lib/demo-data";

export default function FixedPriceListPage() {
  return (
    <PageFrame
      title="一口价商品"
      description="明码标价列表；详情页为「立即购买」。"
      wide
    >
      <ul className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-950/40">
        {fixedPriceProducts.map((row) => (
          <li
            key={row.id}
            className="flex flex-wrap items-center justify-between gap-3 px-4 py-4"
          >
            <div>
              <p className="font-medium text-zinc-900 dark:text-zinc-100">{row.title}</p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {row.price} · 可售 {row.stock} 件
              </p>
            </div>
            <Link
              href={`/fixed-price/${row.id}`}
              className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
            >
              查看详情
            </Link>
          </li>
        ))}
      </ul>
    </PageFrame>
  );
}

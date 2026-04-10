import Link from "next/link";
import { PageFrame } from "@/components/page-frame";
import { flashProducts } from "@/lib/demo-data";

export default function FlashListPage() {
  return (
    <PageFrame
      title="限时抢购专场"
      description="库存倒计时、立即抢；与竞拍共用详情壳，操作区为抢购按钮。"
      wide
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {flashProducts.map((row) => (
          <div
            key={row.id}
            className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950/40"
          >
            <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">{row.title}</h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              抢购价 {row.price} · 剩余库存 {row.stock} · 倒计时 {row.ends}
            </p>
            <Link
              href={`/flash/${row.id}`}
              className="mt-4 inline-block rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
            >
              立即抢
            </Link>
          </div>
        ))}
      </div>
    </PageFrame>
  );
}

import Link from "next/link";
import { PageFrame } from "@/components/page-frame";
import { bulkLots } from "@/lib/demo-data";

export default function BulkListPage() {
  return (
    <PageFrame
      title="大宗专场 / 询价列表"
      description="支持询价、合同条款入口与批量交割协同。"
      wide
      actions={
        <Link
          href="/bulk/inquiry"
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          发起询价
        </Link>
      }
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {bulkLots.map((row) => (
          <div
            key={row.id}
            className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950/40"
          >
            <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">{row.title}</h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              起订：{row.moq} · 参考：{row.refPrice}
            </p>
            <Link
              href={`/bulk/${row.id}`}
              className="mt-4 inline-block text-sm font-medium text-zinc-900 underline dark:text-zinc-100"
            >
              进入专场
            </Link>
          </div>
        ))}
      </div>
    </PageFrame>
  );
}

import { PageFrame } from "@/components/page-frame";
import { inspectionQueueSeller } from "@/lib/demo-data";

export default function SellerInspectionPage() {
  return (
    <PageFrame
      title="质检与估价"
      description="质检任务列表、质检录入页；估价结果（人工 + AI）展示与调整（演示数据）。"
      wide
    >
      <ul className="space-y-3">
        {inspectionQueueSeller.map((q) => (
          <li
            key={q.id}
            className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/40"
          >
            <span className="font-medium text-zinc-900 dark:text-zinc-100">{q.id}</span>
            <span className="ml-2 text-sm text-zinc-600 dark:text-zinc-400">
              {q.wr} · {q.state}
            </span>
          </li>
        ))}
      </ul>
    </PageFrame>
  );
}

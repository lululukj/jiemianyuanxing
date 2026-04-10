import { PageFrame } from "@/components/page-frame";
import { adminReportKpis } from "@/lib/demo-data";

export default function AdminReportsPage() {
  return (
    <PageFrame title="报表" description="成交、GMV、类目、转化率等运营报表（演示数据）。" wide>
      <div className="grid gap-4 sm:grid-cols-3">
        {adminReportKpis.map((k) => (
          <div
            key={k.label}
            className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950/40"
          >
            <p className="text-sm text-zinc-500">{k.label}</p>
            <p className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">{k.value}</p>
            <p className="mt-1 text-xs text-zinc-500">{k.hint}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-zinc-500">图表与导出对接 BI 后替换（当前为演示指标卡片）。</p>
    </PageFrame>
  );
}

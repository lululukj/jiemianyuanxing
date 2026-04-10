import Link from "next/link";
import { PageFrame } from "@/components/page-frame";
import { receiptConsoleStats } from "@/lib/demo-data";

const quick = [
  { href: "/receipt-console/receipts", title: "仓单与审核", desc: "登记单、状态机、驳回与通过" },
  { href: "/receipt-console/inspection", title: "质检与估价", desc: "任务分派、结果复核、AI 估价" },
  { href: "/receipt-console/listing", title: "上架与策略", desc: "起拍价、保证金、竞价窗口" },
  { href: "/receipt-console/logs", title: "操作日志", desc: "全量审计、可追溯" },
];

export default function ReceiptConsoleHomePage() {
  return (
    <PageFrame
      title="仓单后台总览"
      description="总部侧仓单全生命周期管理：登记、质检估价、上架策略与交割协同；关键操作写入操作日志。"
      wide
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="待审核登记" value={String(receiptConsoleStats.pendingAudit)} hint="演示数据" />
        <Stat label="质检待办" value={String(receiptConsoleStats.inspectionTodo)} hint="演示数据" />
        <Stat label="待上架审批" value={String(receiptConsoleStats.listingPending)} hint="演示数据" />
        <Stat label="审计日志条数" value={String(receiptConsoleStats.logCount)} hint="演示数据" />
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {quick.map((q) => (
          <Link
            key={q.href}
            href={q.href}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#F5A623]/40"
          >
            <span className="font-semibold text-[#0F172A]">{q.title}</span>
            <span className="mt-1 block text-sm text-slate-600">{q.desc}</span>
            <span className="mt-3 inline-block text-sm font-medium text-[#F5A623]">进入 →</span>
          </Link>
        ))}
      </div>
    </PageFrame>
  );
}

function Stat({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="mt-1 block text-2xl font-semibold text-[#0F172A]">{value}</span>
      <span className="mt-1 text-xs text-slate-400">{hint}</span>
    </div>
  );
}

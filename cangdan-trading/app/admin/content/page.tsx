import { PageFrame } from "@/components/page-frame";
import { adminContentSlots } from "@/lib/demo-data";

export default function AdminContentPage() {
  return (
    <PageFrame
      title="内容与展位"
      description="首页「正在进行的拍卖」等运营位配置（演示数据）。"
      wide
    >
      <div className="space-y-3">
        {adminContentSlots.map((row) => (
          <div
            key={row.slot}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950/40"
          >
            <span className="font-medium text-zinc-900 dark:text-zinc-100">{row.slot}</span>
            <span className="text-sm text-zinc-600 dark:text-zinc-400">{row.value}</span>
            <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
              {row.status}
            </span>
          </div>
        ))}
      </div>
    </PageFrame>
  );
}

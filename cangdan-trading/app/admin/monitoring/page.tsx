import { PageFrame } from "@/components/page-frame";
import { adminBidMonitoringEvents } from "@/lib/demo-data";

export default function AdminMonitoringPage() {
  return (
    <PageFrame
      title="出价监控 / 异常处理"
      description="恶意出价、流拍处理；列表 + 详情（演示数据）。"
      wide
    >
      <ul className="space-y-3">
        {adminBidMonitoringEvents.map((e) => (
          <li
            key={e.id}
            className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/40"
          >
            <span className="font-mono text-xs text-zinc-500">{e.id}</span>
            <p className="mt-1 text-sm text-zinc-800 dark:text-zinc-200">{e.summary}</p>
            <p className="mt-2 font-mono text-xs text-zinc-500">{e.time}</p>
          </li>
        ))}
      </ul>
    </PageFrame>
  );
}

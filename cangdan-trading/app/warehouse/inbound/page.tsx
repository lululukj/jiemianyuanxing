import { PageFrame } from "@/components/page-frame";
import { warehouseInboundTasks } from "@/lib/demo-data";

export default function WarehouseInboundPage() {
  return (
    <PageFrame
      title="入库协同"
      description="收货确认、扫码入库或对接 WMS 待办（演示数据）。"
      wide
    >
      <ul className="space-y-3">
        {warehouseInboundTasks.map((t) => (
          <li
            key={t.id}
            className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/40"
          >
            <span className="font-mono text-xs text-zinc-500">{t.id}</span>
            <p className="mt-1 font-medium text-zinc-900 dark:text-zinc-100">{t.line}</p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{t.supplier}</p>
          </li>
        ))}
      </ul>
    </PageFrame>
  );
}

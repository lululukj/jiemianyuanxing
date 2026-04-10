import { PageFrame } from "@/components/page-frame";
import { warehouseOutboundRows } from "@/lib/demo-data";

export default function WarehouseOutboundPage() {
  return (
    <PageFrame
      title="出库与交割"
      description="交割单 / 出库指令；物流单录入与货权转移（演示数据）。"
      wide
    >
      <ul className="space-y-3">
        {warehouseOutboundRows.map((row) => (
          <li
            key={row.id}
            className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/40"
          >
            <p className="font-medium">{row.id}</p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{row.line}</p>
            <p className="mt-1 text-xs text-zinc-500">仓单 {row.wr}</p>
          </li>
        ))}
      </ul>
    </PageFrame>
  );
}

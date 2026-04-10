import Link from "next/link";
import { PageFrame } from "@/components/page-frame";
import { inventoryDemo, warehouseInboundTasks, warehouseOutboundRows } from "@/lib/demo-data";

export default function WarehouseHomePage() {
  const inboundN = warehouseInboundTasks.length;
  const outboundN = warehouseOutboundRows.length;
  const skuN = inventoryDemo.length;

  return (
    <PageFrame title="仓储协同总览" description="入库、出库与库存快捷入口（演示数据）。" wide>
      <div className="grid gap-4 sm:grid-cols-3">
        <Link
          href="/warehouse/inbound"
          className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/40"
        >
          <span className="block font-medium">入库待办</span>
          <span className="mt-2 block text-2xl font-semibold">{inboundN}</span>
        </Link>
        <Link
          href="/warehouse/outbound"
          className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/40"
        >
          <span className="block font-medium">出库指令</span>
          <span className="mt-2 block text-2xl font-semibold">{outboundN}</span>
        </Link>
        <Link
          href="/warehouse/inventory"
          className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/40"
        >
          <span className="block font-medium">库存 SKU</span>
          <span className="mt-2 block text-2xl font-semibold">{skuN}</span>
        </Link>
      </div>
    </PageFrame>
  );
}

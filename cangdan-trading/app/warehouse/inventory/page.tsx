import { PageFrame } from "@/components/page-frame";
import { inventoryDemo } from "@/lib/demo-data";

export default function WarehouseInventoryPage() {
  return (
    <PageFrame title="库存视图" description="库区 SKU 视图或 WMS 对接只读（演示数据）。" wide>
      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950/40">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-50 text-xs text-zinc-500 dark:bg-zinc-900/80">
            <tr>
              <th className="px-4 py-3">SKU</th>
              <th className="px-4 py-3">名称</th>
              <th className="px-4 py-3">数量</th>
              <th className="px-4 py-3">库区</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {inventoryDemo.map((r) => (
              <tr key={r.sku}>
                <td className="px-4 py-3 font-mono text-xs">{r.sku}</td>
                <td className="px-4 py-3">{r.name}</td>
                <td className="px-4 py-3">{r.qty}</td>
                <td className="px-4 py-3">{r.zone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageFrame>
  );
}

import { PageFrame } from "@/components/page-frame";
import { settlementRows } from "@/lib/demo-data";

export default function SettlementPage() {
  return (
    <PageFrame
      title="成交结算单"
      description="平台服务费、货款划转、交割完成节点（演示数据）。"
      wide
    >
      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950/40">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-50 text-xs text-zinc-500 dark:bg-zinc-900/80">
            <tr>
              <th className="px-4 py-3">结算单号</th>
              <th className="px-4 py-3">账期</th>
              <th className="px-4 py-3">金额</th>
              <th className="px-4 py-3">状态</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {settlementRows.map((r) => (
              <tr key={r.id}>
                <td className="px-4 py-3 font-mono text-xs">{r.id}</td>
                <td className="px-4 py-3 text-zinc-600">{r.period}</td>
                <td className="px-4 py-3 font-medium">{r.amount}</td>
                <td className="px-4 py-3">{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageFrame>
  );
}

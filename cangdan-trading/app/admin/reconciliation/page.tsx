import { PageFrame } from "@/components/page-frame";
import { adminReconciliationRows } from "@/lib/demo-data";

export default function AdminReconciliationPage() {
  return (
    <PageFrame
      title="对账与发票"
      description="对账单列表、开票申请（演示数据）。"
      wide
    >
      <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-50 text-xs text-zinc-500 dark:bg-zinc-900/80">
            <tr>
              <th className="px-4 py-3">单号</th>
              <th className="px-4 py-3">账期</th>
              <th className="px-4 py-3">主体</th>
              <th className="px-4 py-3">金额</th>
              <th className="px-4 py-3">状态</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 bg-white dark:divide-zinc-800 dark:bg-zinc-950/40">
            {adminReconciliationRows.map((r) => (
              <tr key={r.id}>
                <td className="px-4 py-3 font-mono text-xs">{r.id}</td>
                <td className="px-4 py-3">{r.period}</td>
                <td className="px-4 py-3">{r.party}</td>
                <td className="px-4 py-3">{r.amount}</td>
                <td className="px-4 py-3">{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageFrame>
  );
}

import { PageFrame } from "@/components/page-frame";
import { receiptConsoleReceiptRows } from "@/lib/demo-data";

export default function ReceiptConsoleReceiptsPage() {
  return (
    <PageFrame
      title="仓单与审核"
      description="全平台仓单列表、登记审核、状态干预；对接供应商登记单与仓库回传。"
      wide
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#0F172A] text-xs font-semibold uppercase tracking-wide text-slate-300">
            <tr>
              <th className="px-4 py-3">仓单号</th>
              <th className="px-4 py-3">供应商</th>
              <th className="px-4 py-3">状态</th>
              <th className="px-4 py-3">更新时间</th>
              <th className="px-4 py-3">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-600">
            {receiptConsoleReceiptRows.map((row) => (
              <tr key={row.code} className="hover:bg-slate-50/80">
                <td className="px-4 py-3 font-mono text-xs">{row.code}</td>
                <td className="px-4 py-3">{row.supplier}</td>
                <td className="px-4 py-3">{row.state}</td>
                <td className="px-4 py-3 font-mono text-xs text-slate-500">{row.time}</td>
                <td className="px-4 py-3 text-slate-400">审核</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageFrame>
  );
}

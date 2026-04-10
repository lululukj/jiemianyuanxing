import { PageFrame } from "@/components/page-frame";
import { receiptConsoleLogs } from "@/lib/demo-data";

export default function ReceiptConsoleLogsPage() {
  return (
    <PageFrame
      title="操作日志"
      description="仓单后台关键操作审计：登录、审核、改价、下架、配置变更等；可对接 ELK 与长期归档。"
      wide
    >
      <div className="mb-4 flex flex-wrap gap-2 text-xs text-slate-500">
        <span className="rounded-full bg-slate-100 px-2 py-1">仅演示数据</span>
        <span>支持按时间、操作人、模块、仓单号筛选（待对接）</span>
      </div>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-xs font-semibold uppercase tracking-wide text-slate-600">
            <tr>
              <th className="px-4 py-3">时间</th>
              <th className="px-4 py-3">操作人</th>
              <th className="px-4 py-3">模块</th>
              <th className="px-4 py-3">动作摘要</th>
              <th className="px-4 py-3">来源 IP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {receiptConsoleLogs.map((row) => (
              <tr key={row.id} className="text-slate-700 hover:bg-slate-50/80">
                <td className="whitespace-nowrap px-4 py-3 font-mono text-xs">{row.time}</td>
                <td className="px-4 py-3">{row.operator}</td>
                <td className="px-4 py-3">{row.module}</td>
                <td className="px-4 py-3">{row.action}</td>
                <td className="px-4 py-3 font-mono text-xs text-slate-500">{row.ip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageFrame>
  );
}

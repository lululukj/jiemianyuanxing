import { PageFrame } from "@/components/page-frame";
import { inspectionTasksDemo } from "@/lib/demo-data";

export default function ReceiptConsoleInspectionPage() {
  return (
    <PageFrame
      title="质检与估价"
      description="质检任务分派、结果录入与复核；AI 估价结果确认与调整记录入日志。"
      wide
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-xs font-semibold text-slate-600">
            <tr>
              <th className="px-4 py-3">任务号</th>
              <th className="px-4 py-3">仓单</th>
              <th className="px-4 py-3">等级</th>
              <th className="px-4 py-3">负责人</th>
              <th className="px-4 py-3">状态</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {inspectionTasksDemo.map((t) => (
              <tr key={t.id} className="hover:bg-slate-50/80">
                <td className="px-4 py-3 font-mono text-xs">{t.id}</td>
                <td className="px-4 py-3">{t.wr}</td>
                <td className="px-4 py-3">{t.grade}</td>
                <td className="px-4 py-3">{t.assignee}</td>
                <td className="px-4 py-3">{t.state}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageFrame>
  );
}

import { PageFrame } from "@/components/page-frame";
import { adminReceiptsRows } from "@/lib/demo-data";

export default function AdminReceiptsPage() {
  return (
    <PageFrame
      title="仓单与质检/估价审核"
      description="登记审核、质检结果复核、估价确认（演示数据）。"
      wide
    >
      <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-50 text-xs text-zinc-500 dark:bg-zinc-900/80">
            <tr>
              <th className="px-4 py-3">仓单号</th>
              <th className="px-4 py-3">供应商</th>
              <th className="px-4 py-3">状态</th>
              <th className="px-4 py-3">更新时间</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 bg-white dark:divide-zinc-800 dark:bg-zinc-950/40">
            {adminReceiptsRows.map((r) => (
              <tr key={r.code}>
                <td className="px-4 py-3 font-mono text-xs">{r.code}</td>
                <td className="px-4 py-3">{r.supplier}</td>
                <td className="px-4 py-3">{r.state}</td>
                <td className="px-4 py-3 font-mono text-xs text-zinc-500">{r.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageFrame>
  );
}

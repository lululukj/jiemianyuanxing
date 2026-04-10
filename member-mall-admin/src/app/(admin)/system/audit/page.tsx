import { PageHeader } from "@/components/admin/page-header";

const logs = [
  {
    at: "2026-04-10 11:02:18",
    operator: "zhangsan",
    action: "手工调分",
    target: "M-882910",
    detail: "+500 积分 · 审批单 APR-102",
  },
  {
    at: "2026-04-10 09:55:40",
    operator: "lisi",
    action: "订单改价",
    target: "ORD-20260409-088",
    detail: "运费 10→0 · 待审批",
  },
  {
    at: "2026-04-09 22:11:05",
    operator: "system",
    action: "评级批处理",
    target: "—",
    detail: "v2026.04.01规则 · 影响 12,400 人",
  },
  {
    at: "2026-04-09 18:40:22",
    operator: "wangwu",
    action: "会员冻结",
    target: "M-882912",
    detail: "原因：风控复核",
  },
];

export default function AuditLogPage() {
  return (
    <>
      <PageHeader
        title="操作审计"
        description="关键后台操作留痕，满足合规与追责；支持按操作人、对象、时间导出。"
        actions={
          <button
            type="button"
            className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-600"
          >
            导出 CSV
          </button>
        }
      />

      <div className="mb-4 flex flex-wrap gap-3">
        <input
          type="search"
          placeholder="操作人 / 对象 ID"
          className="min-w-[200px] flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        />
        <select className="rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900">
          <option>全部类型</option>
          <option>积分</option>
          <option>订单</option>
          <option>会员状态</option>
          <option>规则发布</option>
        </select>
        <button
          type="button"
          className="rounded-lg bg-zinc-100 px-4 py-2 text-sm dark:bg-zinc-800"
        >
          筛选
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-50 text-xs text-zinc-500 dark:bg-zinc-800/80">
            <tr>
              <th className="px-4 py-2 font-medium">时间</th>
              <th className="px-4 py-2 font-medium">操作人</th>
              <th className="px-4 py-2 font-medium">动作</th>
              <th className="px-4 py-2 font-medium">对象</th>
              <th className="px-4 py-2 font-medium">详情</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {logs.map((row) => (
              <tr key={row.at + row.action} className="text-zinc-800 dark:text-zinc-200">
                <td className="px-4 py-3 font-mono text-xs text-zinc-500">{row.at}</td>
                <td className="px-4 py-3 font-mono text-xs">{row.operator}</td>
                <td className="px-4 py-3">{row.action}</td>
                <td className="px-4 py-3 font-mono text-xs">{row.target}</td>
                <td className="px-4 py-3 text-xs text-zinc-600 dark:text-zinc-400">
                  {row.detail}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

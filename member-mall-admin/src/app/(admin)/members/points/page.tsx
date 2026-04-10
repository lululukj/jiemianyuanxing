import { PageHeader } from "@/components/admin/page-header";

const ledger = [
  { time: "2026-04-10 11:20", type: "消费获赠", delta: "+120", ref: "ORD-…001" },
  { time: "2026-04-10 09:05", type: "积分抵现", delta: "-2000", ref: "ORD-…001" },
  { time: "2026-04-08 16:40", type: "手工调整", delta: "+500", ref: "审批单 APR-102" },
  { time: "2026-04-07 22:11", type: "兑换扣减", delta: "-3500", ref: "ORD-…002" },
];

const risks = [
  {
    level: "高",
    title: "短时大量新号兑换实物",
    detail: "24h 内 42 个新注册账号兑换同类赠品",
    time: "2026-04-10 08:00",
  },
  {
    level: "中",
    title: "同设备多账号下单",
    detail: "设备指纹 DF-9a2 关联 7 个 UID",
    time: "2026-04-09 21:15",
  },
];

export default function PointsManagementPage() {
  return (
    <>
      <PageHeader
        title="积分管理"
        description="查询任意会员积分流水；手工赠扣需原因与审批；风控看板聚合高风险兑换与注册行为。"
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold">查询会员</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              <input
                type="text"
                placeholder="会员 ID / 手机号"
                className="min-w-[200px] flex-1 rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
              />
              <button
                type="button"
                className="rounded-lg bg-zinc-900 px-4 py-2 text-sm text-white dark:bg-zinc-100 dark:text-zinc-900"
              >
                查询流水
              </button>
            </div>
            <p className="mt-2 text-xs text-zinc-500">
              演示会员：138****8000 · 当前可用积分{" "}
              <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                12,580
              </span>
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="border-b border-zinc-100 px-4 py-3 dark:border-zinc-800">
              <h2 className="text-sm font-semibold">积分明细（示例）</h2>
            </div>
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-50 text-xs text-zinc-500 dark:bg-zinc-800/80">
                <tr>
                  <th className="px-4 py-2 font-medium">时间</th>
                  <th className="px-4 py-2 font-medium">类型</th>
                  <th className="px-4 py-2 font-medium">变动</th>
                  <th className="px-4 py-2 font-medium">关联单号</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {ledger.map((row) => (
                  <tr key={row.time + row.type} className="text-zinc-800 dark:text-zinc-200">
                    <td className="px-4 py-3 text-xs text-zinc-500">{row.time}</td>
                    <td className="px-4 py-3">{row.type}</td>
                    <td
                      className={`px-4 py-3 font-medium tabular-nums ${
                        row.delta.startsWith("-")
                          ? "text-red-600 dark:text-red-400"
                          : "text-emerald-600 dark:text-emerald-400"
                      }`}
                    >
                      {row.delta}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs">{row.ref}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold">手工调整</h2>
            <label className="mt-3 block text-xs text-zinc-500">调整类型</label>
            <select className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800">
              <option>赠送积分</option>
              <option>扣减积分</option>
            </select>
            <label className="mt-3 block text-xs text-zinc-500">积分数额</label>
            <input
              type="number"
              placeholder="正整数"
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
            />
            <label className="mt-3 block text-xs text-zinc-500">原因说明</label>
            <textarea
              rows={3}
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
              placeholder="必填，将写入审计日志"
            />
            <button
              type="button"
              className="mt-3 w-full rounded-lg bg-zinc-900 py-2 text-sm text-white dark:bg-zinc-100 dark:text-zinc-900"
            >
              提交审批流
            </button>
          </div>

          <div className="rounded-xl border border-red-200 bg-red-50/80 p-4 dark:border-red-900 dark:bg-red-950/40">
            <h2 className="text-sm font-semibold text-red-900 dark:text-red-100">
              风控监控
            </h2>
            <ul className="mt-3 space-y-3">
              {risks.map((r) => (
                <li
                  key={r.title}
                  className="rounded-lg border border-red-100 bg-white/80 p-3 text-sm dark:border-red-900 dark:bg-zinc-900/80"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-zinc-900 dark:text-zinc-50">
                      {r.title}
                    </span>
                    <span className="shrink-0 rounded bg-red-600 px-1.5 py-0.5 text-xs text-white">
                      {r.level}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                    {r.detail}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">{r.time}</p>
                  <button
                    type="button"
                    className="mt-2 text-xs font-medium text-red-700 underline dark:text-red-300"
                  >
                    查看关联订单 / 用户
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}

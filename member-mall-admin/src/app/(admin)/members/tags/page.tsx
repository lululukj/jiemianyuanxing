import { PageHeader } from "@/components/admin/page-header";

const tags = [
  {
    code: "corp_whitelist",
    name: "企采白名单",
    members: 420,
    rule: "手工导入 + 合同编号校验",
    updated: "2026-04-01",
  },
  {
    code: "high_aov",
    name: "高客单",
    members: 3_200,
    rule: "近 90 天 AOV ≥ 500",
    updated: "2026-04-08",
  },
  {
    code: "risk_watch",
    name: "风控观察",
    members: 86,
    rule: "同设备多号 / 短时密集兑换",
    updated: "2026-04-09",
  },
  {
    code: "new_30d",
    name: "新客 30 天",
    members: 12_100,
    rule: "注册 ≤30 天",
    updated: "每日自动",
  },
];

export default function MemberTagsPage() {
  return (
    <>
      <PageHeader
        title="会员标签"
        description="标签用于商品可见性、活动圈选与评级灰度；支持规则标签与手工标签。"
        actions={
          <button
            type="button"
            className="rounded-lg bg-zinc-900 px-3 py-2 text-sm text-white dark:bg-zinc-100 dark:text-zinc-900"
          >
            新建标签
          </button>
        }
      />

      <div className="mb-6 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-sm font-semibold">规则标签调度</h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          建议每日离线任务重算；大促期可缩短为每小时（注意画像服务 QPS）。
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            className="rounded-lg bg-zinc-100 px-3 py-2 text-sm dark:bg-zinc-800"
          >
            立即全量重算
          </button>
          <button
            type="button"
            className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-600"
          >
            查看最近一次任务日志
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead className="bg-zinc-50 text-xs text-zinc-500 dark:bg-zinc-800/80">
            <tr>
              <th className="px-4 py-2 font-medium">Code</th>
              <th className="px-4 py-2 font-medium">名称</th>
              <th className="px-4 py-2 font-medium">覆盖人数</th>
              <th className="px-4 py-2 font-medium">规则 / 来源</th>
              <th className="px-4 py-2 font-medium">更新</th>
              <th className="px-4 py-2 font-medium">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {tags.map((t) => (
              <tr key={t.code} className="text-zinc-800 dark:text-zinc-200">
                <td className="px-4 py-3 font-mono text-xs">{t.code}</td>
                <td className="px-4 py-3">{t.name}</td>
                <td className="px-4 py-3 tabular-nums">{t.members.toLocaleString("en-US")}</td>
                <td className="px-4 py-3 text-xs text-zinc-600 dark:text-zinc-400">
                  {t.rule}
                </td>
                <td className="px-4 py-3 text-xs text-zinc-500">{t.updated}</td>
                <td className="px-4 py-3">
                  <button
                    type="button"
                    className="mr-3 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
                  >
                    编辑
                  </button>
                  <button
                    type="button"
                    className="text-sm font-medium text-zinc-500 hover:underline"
                  >
                    圈选预览
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

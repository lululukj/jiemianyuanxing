import { PageHeader } from "@/components/admin/page-header";

const tiers = [
  {
    code: "Lv1",
    name: "普通会员",
    minGrowth: 0,
    discount: "无",
    pointsMult: "1x",
    perks: "基础积分、标准客服",
    downgrade: "—",
  },
  {
    code: "Lv3",
    name: "银卡",
    minGrowth: 10_000,
    discount: "9折（商城价）",
    pointsMult: "1.2x",
    perks: "生日券、退换货优先",
    downgrade: "连续 12 个月成长值 < 8k 降至 Lv1",
  },
  {
    code: "Lv5",
    name: "金卡",
    minGrowth: 50_000,
    discount: "8 折（商城价）",
    pointsMult: "1.5x",
    perks: "专属客服、秒杀提前入场",
    downgrade: "连续 12 个月成长值 < 40k 降至 Lv3",
  },
];

export default function TierRulesPage() {
  return (
    <>
      <PageHeader
        title="会员评级规则"
        description="配置等级名称、成长值门槛、权益倍率与升降级策略；与订单、积分引擎对齐后生效。"
        actions={
          <button
            type="button"
            className="rounded-lg bg-zinc-900 px-3 py-2 text-sm text-white dark:bg-zinc-100 dark:text-zinc-900"
          >
            发布新版本
          </button>
        }
      />

      <div className="mb-6 grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold">成长值来源</h2>
          <ul className="mt-2 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
            <li>· 实付 1 元 = 1 成长值（可排除部分类目）</li>
            <li>· 活动赠送 / 手工调整（需审计）</li>
            <li>· 退款冲减对应成长值</li>
          </ul>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold">升级判定</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            每日凌晨批处理；实时场景可在支付成功后异步重算（防超卖等级权益时建议走消息队列）。
          </p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold">降级 / 保级</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            滚动 12 个月成长值；可配置「保级窗口」与例外白名单（集团客户）。
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="border-b border-zinc-100 px-4 py-3 dark:border-zinc-800">
          <h2 className="text-sm font-semibold">等级矩阵（可编辑草稿）</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px] text-left text-sm">
            <thead className="bg-zinc-50 text-xs text-zinc-500 dark:bg-zinc-800/80">
              <tr>
                <th className="px-4 py-2 font-medium">代码</th>
                <th className="px-4 py-2 font-medium">对外名称</th>
                <th className="px-4 py-2 font-medium">成长值 ≥</th>
                <th className="px-4 py-2 font-medium">商城折扣</th>
                <th className="px-4 py-2 font-medium">积分倍率</th>
                <th className="px-4 py-2 font-medium">核心权益摘要</th>
                <th className="px-4 py-2 font-medium">降级条件摘要</th>
                <th className="px-4 py-2 font-medium">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {tiers.map((t) => (
                <tr key={t.code} className="text-zinc-800 dark:text-zinc-200">
                  <td className="px-4 py-3 font-mono text-xs">{t.code}</td>
                  <td className="px-4 py-3">{t.name}</td>
                  <td className="px-4 py-3 tabular-nums">{t.minGrowth.toLocaleString("en-US")}</td>
                  <td className="px-4 py-3 text-xs">{t.discount}</td>
                  <td className="px-4 py-3">{t.pointsMult}</td>
                  <td className="px-4 py-3 text-xs text-zinc-600 dark:text-zinc-400">
                    {t.perks}
                  </td>
                  <td className="px-4 py-3 text-xs text-zinc-600 dark:text-zinc-400">
                    {t.downgrade}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
                    >
                      编辑
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-sm font-semibold">规则版本与灰度</h2>
        <div className="mt-3 flex flex-wrap gap-4 text-sm">
          <label className="flex flex-col gap-1">
            <span className="text-xs text-zinc-500">当前线上版本</span>
            <select className="rounded-lg border border-zinc-200 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-800">
              <option>v2026.04.01（稳定）</option>
              <option>v2026.03.15</option>
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-xs text-zinc-500">草稿预览（可选会员标签）</span>
            <input
              type="text"
              placeholder="标签 code，如 internal_beta"
              className="min-w-[220px] rounded-lg border border-zinc-200 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-800"
            />
          </label>
        </div>
      </div>
    </>
  );
}

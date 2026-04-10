import { PageHeader } from "@/components/admin/page-header";

const demoProducts = [
  {
    id: "SKU-FW-10001",
    name: "经典帆布鞋 · 男女同款（41码）",
    lv1: 199,
    lv3: 179.1,
    lv5: 159.2,
    pointsDeduct: "50%",
    pointsReward: "1.2x",
    visible: "Lv3+",
  },
  {
    id: "SKU-FW-20088",
    name: "碳板竞速跑鞋 Pro（42 码）",
    lv1: 899,
    lv3: 809.1,
    lv5: 719.2,
    pointsDeduct: "30%",
    pointsReward: "2x",
    visible: "标签：企采白名单",
  },
];

export default function MallProductsPage() {
  return (
    <>
      <PageHeader
        title="商品管理"
        description="多维度定价、积分规则与可见性控制。以下为表单与列表示意，可对接商品中心。"
        actions={
          <>
            <button
              type="button"
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-medium text-zinc-800 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-200"
            >
              导入 Excel
            </button>
            <button
              type="button"
              className="rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
            >
              新建商品
            </button>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="lg:col-span-2 space-y-4">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              筛选
            </h2>
            <div className="mt-3 flex flex-wrap gap-3">
              <input
                type="search"
                placeholder="商品名称 / SKU"
                className="min-w-[200px] flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
              />
              <select className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900">
                <option>全部可见策略</option>
                <option>全员可见</option>
                <option>按等级</option>
                <option>按标签</option>
              </select>
              <button
                type="button"
                className="rounded-lg bg-zinc-100 px-3 py-2 text-sm font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
              >
                查询
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="border-b border-zinc-100 px-4 py-3 dark:border-zinc-800">
              <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                商品列表
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-zinc-50 text-xs text-zinc-500 dark:bg-zinc-800/80">
                  <tr>
                    <th className="px-4 py-2 font-medium">SKU</th>
                    <th className="px-4 py-2 font-medium">名称</th>
                    <th className="px-4 py-2 font-medium">Lv1 原价</th>
                    <th className="px-4 py-2 font-medium">Lv3 (-10%)</th>
                    <th className="px-4 py-2 font-medium">Lv5 (-20%)</th>
                    <th className="px-4 py-2 font-medium">积分抵现上限</th>
                    <th className="px-4 py-2 font-medium">购后积分倍率</th>
                    <th className="px-4 py-2 font-medium">可见范围</th>
                    <th className="px-4 py-2 font-medium">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {demoProducts.map((row) => (
                    <tr key={row.id} className="text-zinc-800 dark:text-zinc-200">
                      <td className="px-4 py-3 font-mono text-xs">{row.id}</td>
                      <td className="px-4 py-3">{row.name}</td>
                      <td className="px-4 py-3 tabular-nums">¥{row.lv1}</td>
                      <td className="px-4 py-3 tabular-nums">¥{row.lv3}</td>
                      <td className="px-4 py-3 tabular-nums">¥{row.lv5}</td>
                      <td className="px-4 py-3">{row.pointsDeduct}</td>
                      <td className="px-4 py-3">{row.pointsReward}</td>
                      <td className="px-4 py-3 text-xs text-zinc-600 dark:text-zinc-400">
                        {row.visible}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
                        >
                          编辑规则
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <aside className="space-y-4">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              价格体系（示例）
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              按会员等级配置折扣；可与标签价、活动价叠加策略在引擎侧统一计算。
            </p>
            <ul className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              <li className="flex justify-between">
                <span>Lv1</span>
                <span className="text-zinc-500">原价</span>
              </li>
              <li className="flex justify-between">
                <span>Lv3</span>
                <span className="text-zinc-500">9 折</span>
              </li>
              <li className="flex justify-between">
                <span>Lv5</span>
                <span className="text-zinc-500">8 折</span>
              </li>
            </ul>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              积分规则摘要
            </h2>
            <label className="mt-3 flex cursor-default items-center gap-2 text-sm">
              <input type="checkbox" defaultChecked disabled className="rounded opacity-70" />
              参与积分抵现
            </label>
            <label className="mt-2 flex cursor-default items-center gap-2 text-sm">
              <input type="checkbox" defaultChecked disabled className="rounded opacity-70" />
              购后返积分（倍率可配）
            </label>
                       <p className="mt-2 text-xs text-zinc-500">
              抵现比例上限、倍率与黑名单类目可在「规则模板」中批量下发。
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              可见性
            </h2>
            <select className="mt-3 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800">
              <option>全员可见</option>
              <option>仅指定等级</option>
              <option>仅标签人群</option>
            </select>
            <p className="mt-2 text-xs text-zinc-500">
              支持多级与标签组合；保存前可预览影响会员数（需会员画像接口）。
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}

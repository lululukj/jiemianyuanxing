import { PageHeader } from "@/components/admin/page-header";

const tree = [
  {
    name: "食品饮料",
    code: "food",
    children: [
      { name: "冲调谷物", code: "food-cereal", sku: 128 },
      { name: "休闲零食", code: "food-snack", sku: 340 },
    ],
  },
  {
    name: "美妆个护",
    code: "beauty",
    children: [{ name: "面部护理", code: "beauty-face", sku: 96 }],
  },
  {
    name: "虚拟权益",
    code: "virtual",
    children: [
      { name: "品牌券包", code: "virtual-coupon", sku: 45 },
      { name: "视频会员", code: "virtual-video", sku: 12 },
    ],
  },
];

export default function MallCategoriesPage() {
  return (
    <>
      <PageHeader
        title="类目管理"
        description="维护前台类目树与后台类目映射；可配置积分抵扣黑名单类目（示意）。"
        actions={
          <button
            type="button"
            className="rounded-lg bg-zinc-900 px-3 py-2 text-sm text-white dark:bg-zinc-100 dark:text-zinc-900"
          >
            新增一级类目
          </button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-3">
          {tree.map((cat) => (
            <div
              key={cat.code}
              className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-medium text-zinc-900 dark:text-zinc-50">
                    {cat.name}
                  </span>
                  <span className="ml-2 font-mono text-xs text-zinc-500">{cat.code}</span>
                </div>
                <button
                  type="button"
                  className="text-sm text-blue-600 hover:underline dark:text-blue-400"
                >
                  添加子类目
                </button>
              </div>
              <ul className="mt-3 space-y-2 border-l-2 border-zinc-100 pl-3 dark:border-zinc-800">
                {cat.children.map((c) => (
                  <li
                    key={c.code}
                    className="flex flex-wrap items-center justify-between gap-2 text-sm"
                  >
                    <span>
                      {c.name}{" "}
                      <span className="font-mono text-xs text-zinc-500">({c.code})</span>
                    </span>
                    <span className="text-xs text-zinc-500">SKU {c.sku}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <aside className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold">积分策略（示意）</h2>
          <label className="mt-3 flex items-center gap-2 text-sm">
            <input type="checkbox" className="rounded" />
            虚拟类目不参与积分抵现
          </label>
          <label className="mt-2 flex items-center gap-2 text-sm">
            <input type="checkbox" defaultChecked className="rounded" />
            虚拟类目购后不返积分
          </label>
          <p className="mt-3 text-xs text-zinc-500">
            与商品管理中的单品规则叠加时，取更严格策略（可配置）。
          </p>
        </aside>
      </div>
    </>
  );
}

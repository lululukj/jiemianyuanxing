import { PageHeader } from "@/components/admin/page-header";
import { StatCard } from "@/components/admin/stat-card";

export default function AnalyticsPage() {
  return (
    <>
      <PageHeader
        title="商城看板"
        description="转化率归因：对比会员与非会员客单价、积分兑换结构、以及进入商城的流量来源分布。"
        actions={
          <select className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900">
            <option>近 7 天</option>
            <option>近 30 天</option>
            <option>本季度</option>
          </select>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="会员客单价 AOV"
          value="186 元"
          hint="非会员对照 132 元"
        />
        <StatCard label="会员订单占比" value="61%" hint="按成交金额" />
        <StatCard label="积分兑换占比" value="18%" hint="占 GMV 折算" />
        <StatCard label="整体转化率" value="3.2%" hint="访问 → 成交" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold">会员消费对比</h2>
          <p className="mt-1 text-xs text-zinc-500">
            对比会员与非会员的平均客单价、件单价与连带率（示意数据）。
          </p>
          <div className="mt-4 flex h-48 items-end justify-around gap-2 rounded-lg bg-gradient-to-t from-blue-50 to-transparent px-4 pb-2 dark:from-blue-950/50">
            {[
              { label: "非会员", value: 132 },
              { label: "会员", value: 186 },
            ].map((bar) => (
              <div key={bar.label} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full max-w-[80px] rounded-t-md bg-blue-500/90 dark:bg-blue-600"
                  style={{ height: `${(bar.value / 200) * 160}px` }}
                />
                <span className="text-xs text-zinc-600 dark:text-zinc-400">
                  {bar.label}
                </span>
                <span className="text-xs tabular-nums text-zinc-500">
                  {bar.value} 元
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold">积分兑换结构</h2>
          <p className="mt-1 text-xs text-zinc-500">
            实物 / 虚拟权益 / 平台券的兑换金额占比（示意）。
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            {[
              { label: "实物商品", pct: 52, color: "bg-emerald-500" },
              { label: "虚拟权益", pct: 28, color: "bg-amber-500" },
              { label: "优惠券类", pct: 20, color: "bg-violet-500" },
            ].map((row) => (
              <li key={row.label}>
                <div className="flex justify-between text-xs">
                  <span>{row.label}</span>
                  <span className="tabular-nums text-zinc-500">{row.pct}%</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                  <div
                    className={`h-full rounded-full ${row.color}`}
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="lg:col-span-2 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold">流量归因</h2>
          <p className="mt-1 text-xs text-zinc-500">
            进入商城的流量来源：公众号菜单、短信链接、小程序搜索等（UV 占比示意）。
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead className="text-xs text-zinc-500">
                <tr>
                  <th className="pb-2 font-medium">来源</th>
                  <th className="pb-2 font-medium">UV 占比</th>
                  <th className="pb-2 font-medium">成交转化率</th>
                  <th className="pb-2 font-medium">备注</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {[
                  {
                    src: "公众号菜单",
                    uv: "38%",
                    cvr: "2.8%",
                    note: "稳定复访",
                  },
                  {
                    src: "短信短链",
                    uv: "27%",
                    cvr: "4.1%",
                    note: "活动期偏高",
                  },
                  {
                    src: "小程序搜索",
                    uv: "21%",
                    cvr: "2.2%",
                    note: "新客较多",
                  },
                  {
                    src: "其他 / 直接打开",
                    uv: "14%",
                    cvr: "3.5%",
                    note: "含收藏入口",
                  },
                ].map((row) => (
                  <tr key={row.src} className="text-zinc-800 dark:text-zinc-200">
                    <td className="py-2">{row.src}</td>
                    <td className="py-2 tabular-nums">{row.uv}</td>
                    <td className="py-2 tabular-nums">{row.cvr}</td>
                    <td className="py-2 text-xs text-zinc-500">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}

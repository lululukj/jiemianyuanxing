import Link from "next/link";
import { PageHeader } from "@/components/admin/page-header";
import { StatCard } from "@/components/admin/stat-card";

const members = [
  {
    id: "M-882910",
    name: "王小明",
    phone: "138****8000",
    tier: "Lv5 · 金卡",
    growth: 128_400,
    points: 12_580,
    orders: 42,
    status: "正常",
    regAt: "2024-06-12",
  },
  {
    id: "M-882911",
    name: "李思",
    phone: "139****1203",
    tier: "Lv3 · 银卡",
    growth: 38_200,
    points: 3_200,
    orders: 15,
    status: "正常",
    regAt: "2025-01-08",
  },
  {
    id: "M-882912",
    name: "匿名用户",
    phone: "136****9921",
    tier: "Lv1",
    growth: 2_100,
    points: 890,
    orders: 3,
    status: "冻结",
    regAt: "2026-03-01",
  },
];

export default function MembersPage() {
  return (
    <>
      <PageHeader
        title="会员管理"
        description="查询与维护会员资料、等级、成长值与状态；支持跳转详情查看订单与积分摘要。"
        actions={
          <>
            <Link
              href="/members/add"
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-900"
            >
              添加会员
            </Link>
            <Link
              href="/members/invite"
              className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm text-blue-800 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-200"
            >
              邀请会员
            </Link>
            <Link
              href="/members/review"
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-900"
            >
              资格审核
            </Link>
            <button
              type="button"
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-900"
            >
              导出
            </button>
            <button
              type="button"
              className="rounded-lg bg-zinc-900 px-3 py-2 text-sm text-white dark:bg-zinc-100 dark:text-zinc-900"
            >
              批量打标签
            </button>
          </>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="注册会员" value="128,430" hint="近 30 日 +1,204" />
        <StatCard label="活跃会员（30d）" value="36,200" hint="有下单或登录" />
        <StatCard label="金卡及以上" value="8,910" hint="占6.9%" />
        <StatCard label="冻结 / 风控" value="126" hint="待复核14" />
      </div>

      <div className="mb-4 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">筛选</h2>
        <div className="mt-3 flex flex-wrap gap-3">
          <input
            type="search"
            placeholder="会员 ID / 手机号 / 昵称"
            className="min-w-[200px] flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
          />
          <select className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900">
            <option>全部等级</option>
            <option>Lv1</option>
            <option>Lv3银卡</option>
            <option>Lv5 金卡</option>
          </select>
          <select className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900">
            <option>全部状态</option>
            <option>正常</option>
            <option>冻结</option>
          </select>
          <button
            type="button"
            className="rounded-lg bg-zinc-100 px-4 py-2 text-sm font-medium dark:bg-zinc-800"
          >
            查询
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-zinc-50 text-xs text-zinc-500 dark:bg-zinc-800/80">
            <tr>
              <th className="px-4 py-2 font-medium">会员 ID</th>
              <th className="px-4 py-2 font-medium">昵称</th>
              <th className="px-4 py-2 font-medium">手机</th>
              <th className="px-4 py-2 font-medium">等级</th>
              <th className="px-4 py-2 font-medium">成长值</th>
              <th className="px-4 py-2 font-medium">可用积分</th>
              <th className="px-4 py-2 font-medium">订单数</th>
              <th className="px-4 py-2 font-medium">状态</th>
              <th className="px-4 py-2 font-medium">注册</th>
              <th className="px-4 py-2 font-medium">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {members.map((m) => (
              <tr key={m.id} className="text-zinc-800 dark:text-zinc-200">
                <td className="px-4 py-3 font-mono text-xs">{m.id}</td>
                <td className="px-4 py-3">{m.name}</td>
                <td className="px-4 py-3 text-xs">{m.phone}</td>
                <td className="px-4 py-3 text-xs">{m.tier}</td>
                <td className="px-4 py-3 tabular-nums">{m.growth.toLocaleString("en-US")}</td>
                <td className="px-4 py-3 tabular-nums">{m.points.toLocaleString("en-US")}</td>
                <td className="px-4 py-3 tabular-nums">{m.orders}</td>
                <td className="px-4 py-3">
                  <span
                    className={
                      m.status === "正常"
                        ? "rounded-full bg-emerald-100 px-2 py-0.5 text-xs text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
                        : "rounded-full bg-red-100 px-2 py-0.5 text-xs text-red-800 dark:bg-red-950 dark:text-red-200"
                    }
                  >
                    {m.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-zinc-500">{m.regAt}</td>
                <td className="px-4 py-3">
                  <Link
                    href={`/members/${encodeURIComponent(m.id)}`}
                    className="font-medium text-blue-600 hover:underline dark:text-blue-400"
                  >
                    详情
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

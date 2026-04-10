import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/admin/page-header";

const mock: Record<
  string,
  {
    name: string;
    phone: string;
    tier: string;
    growth: number;
    points: number;
    tags: string[];
    lastOrder: string;
    tierHistory: { at: string; from: string; to: string; reason: string }[];
  }
> = {
  "M-882910": {
    name: "王小明",
    phone: "138****8000",
    tier: "Lv5 · 金卡",
    growth: 128_400,
    points: 12_580,
    tags: ["高客单", "企采白名单"],
    lastOrder: "ORD-20260410-001",
    tierHistory: [
      { at: "2026-01-01", from: "Lv3", to: "Lv5", reason: "年度成长值达标" },
      { at: "2025-06-01", from: "Lv1", to: "Lv3", reason: "累计消费升级" },
    ],
  },
  "M-882911": {
    name: "李思",
    phone: "139****1203",
    tier: "Lv3 · 银卡",
    growth: 38_200,
    points: 3_200,
    tags: ["新客 30 天"],
    lastOrder: "ORD-20260410-002",
    tierHistory: [{ at: "2025-01-08", from: "-", to: "Lv3", reason: "注册礼直升体验" }],
  },
  "M-882912": {
    name: "匿名用户",
    phone: "136****9921",
    tier: "Lv1",
    growth: 2_100,
    points: 890,
    tags: [],
    lastOrder: "ORD-20260409-088",
    tierHistory: [],
  },
};

export default async function MemberDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const decoded = decodeURIComponent(id);
  const row = mock[decoded];

  if (!row) {
    notFound();
  }

  return (
    <>
      <div className="mb-4">
        <Link
          href="/members"
          className="text-sm text-blue-600 hover:underline dark:text-blue-400"
        >
          ← 返回会员列表
        </Link>
      </div>
      <PageHeader
        title={`${row.name} · ${decoded}`}
        description="会员档案、等级轨迹与标签；以下为演示数据。"
        actions={
          <>
            <button
              type="button"
              className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-600"
            >
              冻结账号
            </button>
            <button
              type="button"
              className="rounded-lg bg-zinc-900 px-3 py-2 text-sm text-white dark:bg-zinc-100 dark:text-zinc-900"
            >
              手工调级
            </button>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold">基础信息</h2>
            <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-zinc-500">手机</dt>
                <dd>{row.phone}</dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500">当前等级</dt>
                <dd>{row.tier}</dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500">成长值</dt>
                <dd className="tabular-nums">{row.growth.toLocaleString("en-US")}</dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500">可用积分</dt>
                <dd className="tabular-nums">{row.points.toLocaleString("en-US")}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-zinc-500">标签</dt>
                <dd className="mt-1 flex flex-wrap gap-2">
                  {row.tags.length ? (
                    row.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs dark:bg-zinc-800"
                      >
                        {t}
                      </span>
                    ))
                  ) : (
                    <span className="text-zinc-500">暂无</span>
                  )}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold">等级变更记录</h2>
            {row.tierHistory.length ? (
              <ul className="mt-3 divide-y divide-zinc-100 text-sm dark:divide-zinc-800">
                {row.tierHistory.map((h) => (
                  <li key={h.at} className="flex flex-wrap justify-between gap-2 py-2">
                    <span className="text-zinc-600 dark:text-zinc-400">
                      {h.from} → {h.to}
                    </span>
                    <span className="text-xs text-zinc-500">{h.at}</span>
                    <span className="w-full text-xs text-zinc-500">{h.reason}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-zinc-500">暂无记录</p>
            )}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold">快捷入口</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href={`/orders/${encodeURIComponent(row.lastOrder)}`}
                  className="text-blue-600 hover:underline dark:text-blue-400"
                >
                  最近订单 {row.lastOrder}
                </Link>
              </li>
              <li>
                <Link href="/members/points" className="text-blue-600 hover:underline dark:text-blue-400">
                  积分流水（去积分管理查询）
                </Link>
              </li>
            </ul>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold">备注（示意）</h2>
            <textarea
              rows={4}
              placeholder="内部备注，仅后台可见"
              className="mt-2 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
            />
            <button
              type="button"
              className="mt-2 w-full rounded-lg bg-zinc-100 py-2 text-sm dark:bg-zinc-800"
            >
              保存
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}

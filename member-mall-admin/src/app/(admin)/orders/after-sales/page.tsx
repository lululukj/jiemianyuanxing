import Link from "next/link";
import { PageHeader } from "@/components/admin/page-header";

const tickets = [
  {
    id: "AS-20260410-01",
    order: "ORD-20260409-088",
    member: "136****9921",
    type: "退货退款",
    status: "待审核",
    amount: 89,
    created: "2026-04-10 08:20",
  },
  {
    id: "AS-20260409-02",
    order: "ORD-20260408-112",
    member: "137****5510",
    type: "换货",
    status: "处理中",
    amount: 0,
    created: "2026-04-09 19:02",
  },
  {
    id: "AS-20260408-03",
    order: "ORD-20260407-088",
    member: "135****0092",
    type: "仅退款",
    status: "已完成",
    amount: 39,
    created: "2026-04-08 11:45",
  },
];

export default function AfterSalesPage() {
  return (
    <>
      <PageHeader
        title="售后工单"
        description="聚合退换货、仅退款与客诉补偿；可与订单详情中的改价、退积分联动。"
        actions={
          <Link
            href="/orders"
            className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-600"
          >
            返回订单列表
          </Link>
        }
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {["全部", "待审核", "处理中", "已完成", "已驳回"].map((t, i) => (
          <button
            key={t}
            type="button"
            className={`rounded-full px-3 py-1 text-sm ${
              i === 0
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead className="bg-zinc-50 text-xs text-zinc-500 dark:bg-zinc-800/80">
            <tr>
              <th className="px-4 py-2 font-medium">工单号</th>
              <th className="px-4 py-2 font-medium">订单号</th>
              <th className="px-4 py-2 font-medium">会员</th>
              <th className="px-4 py-2 font-medium">类型</th>
              <th className="px-4 py-2 font-medium">状态</th>
              <th className="px-4 py-2 font-medium">涉款</th>
              <th className="px-4 py-2 font-medium">创建时间</th>
              <th className="px-4 py-2 font-medium">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {tickets.map((row) => (
              <tr key={row.id} className="text-zinc-800 dark:text-zinc-200">
                <td className="px-4 py-3 font-mono text-xs">{row.id}</td>
                <td className="px-4 py-3">
                  <Link
                    href={`/orders/${encodeURIComponent(row.order)}`}
                    className="font-mono text-xs text-blue-600 hover:underline dark:text-blue-400"
                  >
                    {row.order}
                  </Link>
                </td>
                <td className="px-4 py-3 text-xs">{row.member}</td>
                <td className="px-4 py-3">{row.type}</td>
                <td className="px-4 py-3">{row.status}</td>
                <td className="px-4 py-3 tabular-nums">
                  {row.amount === 0 ? "—" : `¥${row.amount}`}
                </td>
                <td className="px-4 py-3 text-xs text-zinc-500">{row.created}</td>
                <td className="px-4 py-3">
                  <button
                    type="button"
                    className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
                  >
                    处理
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

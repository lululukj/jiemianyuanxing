import Link from "next/link";
import { PageHeader } from "@/components/admin/page-header";

const orders = [
  {
    id: "ORD-20260410-001",
    member: "138****8000 · Lv5",
    amount: 239.2,
    status: "待发货",
    type: "普通",
    time: "2026-04-10 09:12",
  },
  {
    id: "ORD-20260410-002",
    member: "139****1203 · Lv3",
    amount: 0,
    status: "待发货",
    type: "积分赠品",
    time: "2026-04-10 10:03",
  },
  {
    id: "ORD-20260409-088",
    member: "136****9921 · Lv1",
    amount: 89,
    status: "售后中",
    type: "普通",
    time: "2026-04-09 18:40",
  },
];

export default function OrdersPage() {
  return (
    <>
      <PageHeader
        title="订单列表"
        description="支持运营改价、退款积分回退与手工补分；普通订单与积分赠品可走不同发货流程。"
        actions={
          <button
            type="button"
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-900"
          >
            导出
          </button>
        }
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {["全部", "待付款", "待发货", "售后中", "已完成"].map((t, i) => (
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
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-zinc-50 text-xs text-zinc-500 dark:bg-zinc-800/80">
            <tr>
              <th className="px-4 py-2 font-medium">订单号</th>
              <th className="px-4 py-2 font-medium">会员</th>
              <th className="px-4 py-2 font-medium">实付</th>
              <th className="px-4 py-2 font-medium">类型</th>
              <th className="px-4 py-2 font-medium">状态</th>
              <th className="px-4 py-2 font-medium">下单时间</th>
              <th className="px-4 py-2 font-medium">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {orders.map((o) => (
              <tr key={o.id} className="text-zinc-800 dark:text-zinc-200">
                <td className="px-4 py-3 font-mono text-xs">{o.id}</td>
                <td className="px-4 py-3 text-xs">{o.member}</td>
                <td className="px-4 py-3 tabular-nums">
                  {o.amount === 0 ? (
                    <span className="text-zinc-500">¥0（纯积分）</span>
                  ) : (
                    `¥${o.amount}`
                  )}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={
                      o.type === "积分赠品"
                        ? "rounded bg-violet-100 px-2 py-0.5 text-xs text-violet-800 dark:bg-violet-950 dark:text-violet-200"
                        : "rounded bg-zinc-100 px-2 py-0.5 text-xs dark:bg-zinc-800"
                    }
                  >
                    {o.type}
                  </span>
                </td>
                <td className="px-4 py-3">{o.status}</td>
                <td className="px-4 py-3 text-xs text-zinc-500">{o.time}</td>
                <td className="px-4 py-3">
                  <Link
                    href={`/orders/${encodeURIComponent(o.id)}`}
                    className="font-medium text-blue-600 hover:underline dark:text-blue-400"
                  >
                    详情 / 干预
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

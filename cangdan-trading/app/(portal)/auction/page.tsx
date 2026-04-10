import Link from "next/link";
import { PageFrame } from "@/components/page-frame";
import { auctionHallRows } from "@/lib/demo-data";

export default function AuctionHallPage() {
  return (
    <PageFrame
      title="拍卖大厅"
      description="与门户「正在进行的拍卖」同源配置；以下为演示列表。"
      wide
      actions={
        <Link
          href="/account/deposit"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-[#0F172A] hover:bg-slate-50"
        >
          保证金说明
        </Link>
      }
    >
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#0F172A] text-xs font-semibold uppercase tracking-wide text-slate-300">
            <tr>
              <th className="px-4 py-3">仓单编号</th>
              <th className="px-4 py-3">标的</th>
              <th className="px-4 py-3">当前价</th>
              <th className="px-4 py-3">参拍人数</th>
              <th className="px-4 py-3">剩余时间</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {auctionHallRows.map((row) => (
              <tr key={row.id} className="bg-white hover:bg-slate-50/80">
                <td className="px-4 py-3 font-mono text-xs text-slate-600">{row.code}</td>
                <td className="px-4 py-3 font-medium text-[#0F172A]">{row.title}</td>
                <td className="px-4 py-3 font-semibold text-[#FF9D00]">{row.price}</td>
                <td className="px-4 py-3 text-slate-600">{row.bidders}</td>
                <td className="px-4 py-3 font-mono text-xs text-slate-500">{row.ends}</td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/auction/${row.id}`}
                    className="font-semibold text-[#FF9D00] hover:underline"
                  >
                    进入
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageFrame>
  );
}

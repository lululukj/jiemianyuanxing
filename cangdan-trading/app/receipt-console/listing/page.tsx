import { PageFrame } from "@/components/page-frame";
import { listingQueueDemo } from "@/lib/demo-data";

export default function ReceiptConsoleListingPage() {
  return (
    <PageFrame
      title="上架与策略"
      description="审核供应商上架申请：起拍价、保证金、模式（竞拍/抢购/一口价/大宗）与时间窗口。"
      wide
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-xs font-semibold text-slate-600">
            <tr>
              <th className="px-4 py-3">上架单</th>
              <th className="px-4 py-3">仓单</th>
              <th className="px-4 py-3">模式</th>
              <th className="px-4 py-3">起拍/标价</th>
              <th className="px-4 py-3">状态</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {listingQueueDemo.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50/80">
                <td className="px-4 py-3 font-mono text-xs">{row.id}</td>
                <td className="px-4 py-3">{row.wr}</td>
                <td className="px-4 py-3">{row.mode}</td>
                <td className="px-4 py-3">{row.startPrice}</td>
                <td className="px-4 py-3">{row.state}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageFrame>
  );
}

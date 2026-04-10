import { PageFrame } from "@/components/page-frame";
import { adminAuctionSessions } from "@/lib/demo-data";

export default function AdminAuctionsPage() {
  return (
    <PageFrame
      title="拍卖与活动配置"
      description="创建场次、绑定仓单、时间与展示位（演示数据）。"
      wide
    >
      <div className="space-y-4">
        {adminAuctionSessions.map((s, i) => (
          <div
            key={i}
            className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950/40"
          >
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">{s.name}</h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {s.start} — {s.end} · 标的数 {s.lots}
            </p>
          </div>
        ))}
      </div>
    </PageFrame>
  );
}

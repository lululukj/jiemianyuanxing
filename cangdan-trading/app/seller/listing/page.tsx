import { PageFrame } from "@/components/page-frame";
import { listingQueueDemo } from "@/lib/demo-data";

const demo = listingQueueDemo[0];

export default function SellerListingPage() {
  return (
    <PageFrame
      title="上架配置"
      description="起拍价、保证金、模式（竞拍/抢购/一口价/大宗）与时间窗口。"
      wide
    >
      <p className="mb-4 text-sm text-zinc-500">
        以下预填来自演示队列「{demo?.id ?? "—"}」· {demo?.wr ?? "—"}
      </p>
      <form className="max-w-2xl space-y-4 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/40">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-sm font-medium">起拍价 / 一口价</label>
            <input
              className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
              readOnly
              defaultValue={demo?.startPrice ?? ""}
            />
          </div>
          <div>
            <label className="text-sm font-medium">保证金</label>
            <input
              className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
              readOnly
              defaultValue="¥20,000（演示）"
            />
          </div>
          <div>
            <label className="text-sm font-medium">交易模式</label>
            <select
              className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
              defaultValue={demo?.mode ?? "竞拍"}
            >
              <option>竞拍</option>
              <option>抢购</option>
              <option>一口价</option>
              <option>大宗</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">时间窗口</label>
            <input
              type="datetime-local"
              className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
              readOnly
              defaultValue="2026-04-10T10:00"
            />
          </div>
        </div>
        <button
          type="button"
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          保存上架策略（演示）
        </button>
      </form>
    </PageFrame>
  );
}

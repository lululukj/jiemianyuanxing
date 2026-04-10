import { PageFrame } from "@/components/page-frame";

export default function RechargePage() {
  return (
    <PageFrame title="充值" description="对接支付渠道后的充值入口（占位）。">
      <form className="max-w-md space-y-4 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/40">
        <div>
          <label className="text-sm font-medium">金额</label>
          <input
            className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            placeholder="¥"
            readOnly
          />
        </div>
        <button
          type="button"
          className="w-full rounded-lg bg-zinc-900 py-2.5 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          下一步（占位）
        </button>
      </form>
    </PageFrame>
  );
}

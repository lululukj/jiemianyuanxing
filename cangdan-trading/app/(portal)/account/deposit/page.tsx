import { PageFrame } from "@/components/page-frame";

export default function DepositPage() {
  return (
    <PageFrame
      title="保证金"
      description="参与竞拍前缴纳；未中标释放规则以产品为准（占位）。"
    >
      <div className="max-w-md space-y-4 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/40">
        <div>
          <label className="text-sm font-medium">应缴金额（示例）</label>
          <p className="mt-1 text-2xl font-semibold">¥10,000</p>
        </div>
        <button
          type="button"
          className="w-full rounded-lg bg-zinc-900 py-2.5 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          去支付（占位）
        </button>
      </div>
    </PageFrame>
  );
}

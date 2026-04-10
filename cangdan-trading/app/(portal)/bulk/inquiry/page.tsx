import { PageFrame } from "@/components/page-frame";

export default function BulkInquiryPage() {
  return (
    <PageFrame title="大宗询价 / 下单" description="填写量级、期望交期与条款备注（占位表单）。" wide>
      <form className="max-w-xl space-y-4 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/40">
        <div>
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">意向数量</label>
          <input
            className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            placeholder="吨 / 件"
            readOnly
          />
        </div>
        <div>
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">期望交期</label>
          <input
            type="date"
            className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            readOnly
          />
        </div>
        <div>
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">条款备注</label>
          <textarea
            className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            rows={4}
            readOnly
            placeholder="质量、检验、结算方式等"
          />
        </div>
        <button
          type="button"
          className="rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          提交询价（占位）
        </button>
      </form>
    </PageFrame>
  );
}

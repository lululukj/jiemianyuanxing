import { PageFrame } from "@/components/page-frame";

export default function NewReceiptPage() {
  return (
    <PageFrame
      title="创建入库 / 登记申请"
      description="填写货品、数量、仓库等；保存为仓单草稿。"
      wide
    >
      <form className="max-w-2xl space-y-4 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/40">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="品类" />
          <Field label="数量" />
          <Field label="目标仓库" />
          <Field label="联系人" />
        </div>
        <div>
          <label className="text-sm font-medium">备注</label>
          <textarea
            className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            rows={3}
            readOnly
          />
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
          >
            提交登记（占位）
          </button>
          <button
            type="button"
            className="rounded-lg border border-zinc-300 px-4 py-2 text-sm dark:border-zinc-600"
          >
            存草稿
          </button>
        </div>
      </form>
    </PageFrame>
  );
}

function Field({ label }: { label: string }) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <input
        className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
        readOnly
      />
    </div>
  );
}

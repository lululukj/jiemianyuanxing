import { PageFrame } from "@/components/page-frame";

export default function VerifyPage() {
  return (
    <PageFrame
      title="实名 / 企业认证"
      description="个人实名、企业营业执照与授权书（占位）。"
      wide
    >
      <form className="max-w-xl space-y-4 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/40">
        <div>
          <label className="text-sm font-medium">企业名称</label>
          <input
            className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            readOnly
          />
        </div>
        <div>
          <label className="text-sm font-medium">统一社会信用代码</label>
          <input
            className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            readOnly
          />
        </div>
        <button
          type="button"
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          提交审核（占位）
        </button>
      </form>
    </PageFrame>
  );
}

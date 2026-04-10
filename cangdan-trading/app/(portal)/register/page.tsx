import Link from "next/link";
import { PageFrame } from "@/components/page-frame";

export default function RegisterPage() {
  return (
    <PageFrame
      title="注册"
      description="个人或企业主体注册；B 端仓单通常需企业认证（占位）。"
    >
      <form className="max-w-md space-y-4 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/40">
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            主体类型
          </label>
          <select className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950">
            <option>企业</option>
            <option>个人</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            联系人手机
          </label>
          <input
            className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            placeholder="请输入"
            readOnly
          />
        </div>
        <button
          type="button"
          className="w-full rounded-lg bg-zinc-900 py-2.5 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          提交注册（占位）
        </button>
        <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
          已有账号？{" "}
          <Link href="/login" className="font-medium text-zinc-900 underline dark:text-zinc-100">
            登录
          </Link>
        </p>
      </form>
    </PageFrame>
  );
}

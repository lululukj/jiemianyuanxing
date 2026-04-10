import Link from "next/link";
import { PageFrame } from "@/components/page-frame";

export default function LoginPage() {
  return (
    <PageFrame title="登录" description="账号密码 / 短信 / 企业 SSO 等接入点（占位）。">
      <form className="max-w-md space-y-4 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/40">
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            手机号 / 邮箱
          </label>
          <input
            className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            placeholder="请输入"
            readOnly
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            密码
          </label>
          <input
            type="password"
            className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            placeholder="请输入"
            readOnly
          />
        </div>
        <button
          type="button"
          className="w-full rounded-lg bg-zinc-900 py-2.5 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          登录（占位）
        </button>
        <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
          没有账号？{" "}
          <Link href="/register" className="font-medium text-zinc-900 underline dark:text-zinc-100">
            注册
          </Link>
        </p>
      </form>
    </PageFrame>
  );
}

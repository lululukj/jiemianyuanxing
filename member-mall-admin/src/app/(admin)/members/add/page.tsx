import Link from "next/link";
import { PageHeader } from "@/components/admin/page-header";

export default function MemberAddPage() {
  return (
    <>
      <div className="mb-4">
        <Link
          href="/members"
          className="text-sm text-blue-600 hover:underline dark:text-blue-400"
        >
          ← 返回会员列表
        </Link>
      </div>
      <PageHeader
        title="添加会员"
        description="后台手工建档，适用于线下签约、大客户导入等场景；提交后可在会员列表中查询。"
      />
      <div className="mx-auto max-w-xl rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              会员昵称 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="对外展示名称"
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              手机号 <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              required
              placeholder="11 位手机号"
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              初始等级
            </label>
            <select className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800">
              <option>Lv1 普通会员</option>
              <option>Lv3 银卡</option>
              <option>Lv5 金卡</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              备注
            </label>
            <textarea
              rows={3}
              placeholder="渠道、合同编号等内部备注"
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="rounded-lg bg-zinc-900 px-4 py-2 text-sm text-white dark:bg-zinc-100 dark:text-zinc-900"
            >
              提交建档
            </button>
            <Link
              href="/members"
              className="rounded-lg border border-zinc-300 px-4 py-2 text-sm dark:border-zinc-600"
            >
              取消
            </Link>
          </div>
        </form>
      </div>
    </>
  );
}

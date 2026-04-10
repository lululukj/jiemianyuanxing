import Link from "next/link";

export default function ReviewNotFound() {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
      <h1 className="text-lg font-semibold">未找到申请单</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        请从资格审核列表进入演示申请单。
      </p>
      <Link
        href="/members/review"
        className="mt-4 inline-block text-sm text-blue-600 hover:underline dark:text-blue-400"
      >
        返回列表
      </Link>
    </div>
  );
}

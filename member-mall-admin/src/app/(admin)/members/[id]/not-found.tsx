import Link from "next/link";

export default function MemberNotFound() {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
      <h1 className="text-lg font-semibold">未找到会员</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        请从会员列表进入演示会员，或使用列表中的会员 ID。
      </p>
      <Link href="/members" className="mt-4 inline-block text-sm text-blue-600 hover:underline dark:text-blue-400">
        返回会员列表
      </Link>
    </div>
  );
}

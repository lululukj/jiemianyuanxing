import Link from "next/link";

export default function OrderNotFound() {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
      <h1 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
        未找到订单
      </h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        该订单号暂无演示数据，请从订单列表进入示例订单。
      </p>
      <Link
        href="/orders"
        className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
      >
        返回订单列表
      </Link>
    </div>
  );
}

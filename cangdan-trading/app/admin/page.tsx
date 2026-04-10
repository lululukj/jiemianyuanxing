import Link from "next/link";
import { PageFrame } from "@/components/page-frame";

export default function AdminHomePage() {
  return (
    <PageFrame
      title="运营总览"
      description="用户、仓单、拍卖、订单与异常处理的快捷入口（演示数据）。"
      wide
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Quick href="/admin/users" title="用户与认证" />
        <Quick href="/admin/receipts" title="仓单审核" />
        <Quick href="/admin/auctions" title="拍卖与活动" />
        <Quick href="/admin/orders" title="订单与异常" />
        <Quick href="/admin/reports" title="报表" />
        <Quick href="/admin/reconciliation" title="对账与发票" />
        <Quick href="/admin/risk" title="风控与审计" />
      </div>
    </PageFrame>
  );
}

function Quick({ href, title }: { href: string; title: string }) {
  return (
    <Link
      href={href}
      className="rounded-xl border border-zinc-200 bg-white p-4 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950/40 dark:hover:border-zinc-700"
    >
      <span className="block font-medium text-zinc-900 dark:text-zinc-100">{title}</span>
      <span className="mt-2 block text-sm text-zinc-500">进入</span>
    </Link>
  );
}

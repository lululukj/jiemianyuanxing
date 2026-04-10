import Link from "next/link";
import { PageFrame } from "@/components/page-frame";
import { sellerDashboardStats } from "@/lib/demo-data";

export default function SellerHomePage() {
  return (
    <PageFrame
      title="供应商工作台"
      description="仓单登记、质检估价、上架拍卖与销售结算入口总览（演示数据）。"
      wide
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="待入库" value={sellerDashboardStats.pendingInbound} href="/seller/receipts" />
        <StatCard
          label="待质检/估价"
          value={sellerDashboardStats.pendingInspection}
          href="/seller/inspection"
        />
        <StatCard label="交易中" value={sellerDashboardStats.trading} href="/seller/receipts" />
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/seller/receipts/new"
          className="rounded-lg bg-[#FF9D00] px-4 py-2 text-sm font-semibold text-[#0F172A] hover:bg-[#ffb033]"
        >
          登记新仓单
        </Link>
        <Link
          href="/seller/sales"
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-[#0F172A] hover:bg-slate-50"
        >
          销售订单
        </Link>
      </div>
    </PageFrame>
  );
}

function StatCard({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-[#FF9D00]/40"
    >
      <span className="block text-sm text-slate-500">{label}</span>
      <span className="mt-2 block text-2xl font-semibold text-[#0F172A]">{value}</span>
    </Link>
  );
}

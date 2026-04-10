import Link from "next/link";
import { PageFrame } from "@/components/page-frame";
import { getOrderDetail } from "@/lib/demo-data";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function OrderDetailPage({ params }: PageProps) {
  const { id } = await params;
  const d = getOrderDetail(id);

  return (
    <PageFrame
      title={`订单详情 · ${d.orderId}`}
      description="仓单、费用、保证金抵扣、物流与节点（演示数据）。"
      wide
      actions={
        <Link href="/orders/dispute" className="text-sm underline">
          售后 / 争议
        </Link>
      }
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950/40">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">成交信息</h2>
          <dl className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            <div className="flex justify-between gap-4">
              <dt>关联仓单</dt>
              <dd>{d.wr}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>成交价</dt>
              <dd>{d.amount}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>保证金抵扣</dt>
              <dd>{d.deposit}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>平台服务费</dt>
              <dd>{d.fee}</dd>
            </div>
          </dl>
        </section>
        <section className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950/40">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">物流</h2>
          <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
            物流单号：{d.logistics} ·{" "}
            <Link href="/logistics/demo-1" className="underline">
              查看轨迹
            </Link>
          </p>
        </section>
      </div>
    </PageFrame>
  );
}

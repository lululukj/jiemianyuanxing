import { PageFrame } from "@/components/page-frame";
import { getSellerReceiptDetail } from "@/lib/demo-data";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function ReceiptDetailPage({ params }: PageProps) {
  const { id } = await params;
  const d = getSellerReceiptDetail(id);

  return (
    <PageFrame
      title={`仓单详情 · ${d.code}`}
      description="状态、SKU、数量、仓库、关联质检/估价/上架单与货权记录（演示数据）。"
      wide
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950/40">
          <h2 className="text-sm font-semibold">基本信息</h2>
          <dl className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            <div className="flex justify-between gap-4">
              <dt>仓单号</dt>
              <dd className="font-mono">{d.code}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>仓库</dt>
              <dd>{d.warehouse}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>状态</dt>
              <dd>{d.state}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>数量</dt>
              <dd>{d.qty}</dd>
            </div>
          </dl>
        </section>
        <section className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950/40">
          <h2 className="text-sm font-semibold">关联单据</h2>
          <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            <li>质检：{d.inspection}</li>
            <li>估价：{d.valuation}</li>
            <li>上架：{d.listing}</li>
          </ul>
        </section>
      </div>
    </PageFrame>
  );
}

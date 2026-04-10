import Link from "next/link";
import { PageFrame } from "@/components/page-frame";
import { ProductDetailShell } from "@/components/trading/product-detail-shell";
import { getBulkLotById } from "@/lib/demo-data";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function BulkDetailPage({ params }: PageProps) {
  const { id } = await params;
  const lot = getBulkLotById(id);

  return (
    <PageFrame title={`大宗详情 · ${lot.title}`} description="量级、条款与询价下单（演示数据）。" wide>
      <ProductDetailShell
        title={lot.title}
        sku={`BK-${id.toUpperCase()}`}
        mode="bulk"
        meta={
          <>
            <p>
              起订量：{lot.moq} · 参考价：{lot.refPrice}
            </p>
            <p>交割地：泉州鞋服产业园交割仓 · 报价有效期：7 天</p>
            <p>合同模板：鞋材大宗采购协议（可下载）</p>
          </>
        }
        actionPanel={
          <div className="space-y-3">
            <Link
              href="/bulk/inquiry"
              className="block w-full rounded-lg bg-zinc-900 py-2.5 text-center text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
            >
              发起询价
            </Link>
            <button
              type="button"
              className="w-full rounded-lg border border-zinc-300 py-2.5 text-sm dark:border-zinc-600"
            >
              下载合同模板（演示）
            </button>
          </div>
        }
      />
    </PageFrame>
  );
}

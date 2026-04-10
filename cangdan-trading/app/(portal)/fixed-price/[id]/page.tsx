import { PageFrame } from "@/components/page-frame";
import { ProductDetailShell } from "@/components/trading/product-detail-shell";
import { getFixedPriceProductById } from "@/lib/demo-data";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function FixedPriceDetailPage({ params }: PageProps) {
  const { id } = await params;
  const p = getFixedPriceProductById(id);

  return (
    <PageFrame title={`一口价详情 · ${p.title}`} description="统一定价购买流程（演示数据）。" wide>
      <ProductDetailShell
        title={p.title}
        sku={`FP-${id.toUpperCase()}`}
        mode="fixed"
        meta={
          <>
            <p>
              单价：{p.price}（含税与否可配置）
            </p>
            <p>可售数量：{p.stock} 件</p>
          </>
        }
        actionPanel={
          <button
            type="button"
            className="w-full rounded-lg bg-zinc-900 py-2.5 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
          >
            立即购买（演示）
          </button>
        }
      />
    </PageFrame>
  );
}

import { PageFrame } from "@/components/page-frame";
import { ProductDetailShell } from "@/components/trading/product-detail-shell";
import { getFlashProductById } from "@/lib/demo-data";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function FlashDetailPage({ params }: PageProps) {
  const { id } = await params;
  const p = getFlashProductById(id);

  return (
    <PageFrame title={`抢购详情 · ${p.title}`} description="库存与倒计时驱动的抢购详情页（演示数据）。" wide>
      <ProductDetailShell
        title={p.title}
        sku={`FS-${id.toUpperCase()}`}
        mode="flash"
        meta={
          <>
            <p>
              单价：{p.price} · 剩余库存：{p.stock}
            </p>
            <p>专场结束倒计时：{p.ends}</p>
          </>
        }
        actionPanel={
          <button
            type="button"
            className="w-full rounded-lg bg-zinc-900 py-2.5 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
          >
            立即抢购（演示）
          </button>
        }
      />
    </PageFrame>
  );
}

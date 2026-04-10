import Link from "next/link";
import { PageFrame } from "@/components/page-frame";
import { ProductDetailShell } from "@/components/trading/product-detail-shell";
import { getAuctionDetail } from "@/lib/demo-data";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AuctionDetailPage({ params }: PageProps) {
  const { id } = await params;
  const d = getAuctionDetail(id);

  return (
    <PageFrame title={`竞拍详情 · ${d.title}`} description="统一详情壳 + 竞拍操作区与出价记录（演示数据）。" wide>
      <ProductDetailShell
        title={d.title}
        sku={d.sku}
        mode="auction"
        meta={
          <>
            <p>
              仓库：{d.warehouse} · 品类：{d.category}
            </p>
            <p>
              当前价：{d.currentPrice} · 加价梯度：{d.bidStep}
            </p>
            <p>参拍人数：{d.participants} · 详情页倒计时见首页同场次</p>
          </>
        }
        actionPanel={
          <div className="space-y-3">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">参与前需缴纳保证金（演示）。</p>
            <Link
              href="/account/deposit"
              className="block w-full rounded-lg bg-zinc-900 py-2.5 text-center text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
            >
              缴纳保证金
            </Link>
            <button
              type="button"
              className="w-full rounded-lg border border-zinc-300 py-2.5 text-sm dark:border-zinc-600"
            >
              出价（演示）
            </button>
          </div>
        }
        records={
          <div>
            <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">出价记录</h3>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              {d.bids.map((b) => (
                <li key={`${b.time}-${b.price}`}>
                  {b.time} · {b.price} · {b.mask}
                </li>
              ))}
            </ul>
          </div>
        }
      />
    </PageFrame>
  );
}

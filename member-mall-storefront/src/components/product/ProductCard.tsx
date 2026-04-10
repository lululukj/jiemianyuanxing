import Link from "next/link";
import type { MemberLevel, Product } from "@/lib/mock-data";
import { memberPriceForUser, PRODUCT_CATEGORY_LABEL } from "@/lib/mock-data";

type Props = {
  product: Product;
  userLevel: MemberLevel;
  loggedIn?: boolean;
};

export function ProductCard({ product, userLevel, loggedIn = true }: Props) {
  const memberPrice = memberPriceForUser(product, userLevel);
  const hiddenForLevel =
    product.memberOnly &&
    product.exclusiveLevels &&
    !product.exclusiveLevels.includes(userLevel);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:border-amber-200 hover:shadow-md">
      <Link
        href={`/products/${product.id}`}
        className="relative block aspect-[4/3] bg-gradient-to-br from-zinc-100 to-zinc-200"
      >
        <div className="absolute left-2 top-2 flex flex-wrap gap-1">
          {product.tag && (
            <span className="rounded-full bg-amber-600 px-2 py-0.5 text-[10px] font-medium text-white md:text-xs">
              {product.tag}
            </span>
          )}
          <span className="rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-medium text-zinc-600 shadow-sm md:text-xs">
            {PRODUCT_CATEGORY_LABEL[product.category]}
          </span>
        </div>
        <div className="flex h-full items-center justify-center p-4 text-center text-sm font-medium text-zinc-500">
          {product.title}
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-3 md:p-4">
        <Link href={`/products/${product.id}`}>
          <h3 className="line-clamp-2 text-sm font-semibold text-zinc-900 md:text-base">
            {product.title}
          </h3>
          <p className="mt-0.5 line-clamp-1 text-xs text-zinc-500">{product.subtitle}</p>
        </Link>

        {hiddenForLevel && !loggedIn ? (
          <p className="mt-auto rounded-lg bg-zinc-100 px-2 py-2 text-center text-xs text-zinc-600">
            登录后查看会员权益价
          </p>
        ) : hiddenForLevel ? (
          <p className="mt-auto rounded-lg bg-amber-50 px-2 py-2 text-center text-xs text-amber-900">
            当前等级不可见专享价 · 升级解锁
          </p>
        ) : (
          <>
            <div className="mt-auto flex flex-wrap items-end gap-x-3 gap-y-1">
              <div>
                <p className="text-[10px] uppercase tracking-wide text-zinc-400 md:text-xs">售价</p>
                <p className="text-sm text-zinc-500 line-through md:text-base">¥{product.salePrice}</p>
              </div>
              <div>
                <p className="text-[10px] font-medium text-amber-700 md:text-xs">会员价</p>
                <p className="text-lg font-bold text-amber-800 md:text-xl">¥{memberPrice}</p>
              </div>
            </div>
            <p className="text-[11px] text-emerald-700 md:text-xs">
              积分最高可抵 {'\u00A5'}
              {product.maxPointsDeductionYuan}
            </p>
          </>
        )}
      </div>
    </article>
  );
}

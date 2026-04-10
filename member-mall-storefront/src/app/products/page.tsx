import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import {
  MOCK_USER,
  PRODUCT_CATEGORY_LABEL,
  type ProductCategory,
  PRODUCTS,
} from "@/lib/mock-data";

const SORTS = ["综合", "上新", "价格", "销量"] as const;

function isCategory(s: string): s is ProductCategory {
  return s in PRODUCT_CATEGORY_LABEL;
}

type Props = { searchParams: Promise<{ cat?: string }> };

export default async function ProductsPage({ searchParams }: Props) {
  const { cat } = await searchParams;
  const activeCat = cat && cat !== "all" && isCategory(cat) ? cat : null;
  const list = activeCat ? PRODUCTS.filter((p) => p.category === activeCat) : PRODUCTS;

  const filterLinks: { href: string; label: string; key: string }[] = [
    { href: "/products", label: "全部", key: "all" },
    ...(
      Object.entries(PRODUCT_CATEGORY_LABEL) as [ProductCategory, string][]
    ).map(([key, label]) => ({
      href: `/products?cat=${key}`,
      label,
      key,
    })),
  ];

  return (
    <div>
      <div className="mb-4 rounded-2xl border border-amber-100 bg-gradient-to-r from-amber-50/90 to-orange-50/80 p-4 md:flex md:items-center md:justify-between md:p-5">
        <div>
          <p className="text-xs font-medium text-amber-900 md:text-sm">春季焕新 · 会员折上折</p>
          <p className="mt-1 text-sm text-zinc-700 md:text-base">
            鞋服配件同享积分抵现，部分款限时加赠成长值。
          </p>
        </div>
        <Link
          href="/points-mall"
          className="mt-3 inline-flex shrink-0 items-center rounded-full bg-amber-600 px-4 py-2 text-sm font-medium text-white md:mt-0"
        >
          去兑好礼
        </Link>
      </div>

      <div className="mb-4 flex flex-col gap-3 border-b border-zinc-200 pb-4 md:mb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 md:text-2xl">商品搜索 / 列表</h1>
          <p className="mt-1 text-sm text-zinc-500">
            共 <span className="font-semibold text-zinc-800">{list.length}</span> 件商品 · 双价展示 ·
            实时会员价 · 列表展示积分最高可抵金额
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs md:text-sm">
          {SORTS.map((s, i) => (
            <span
              key={s}
              className={
                i === 0
                  ? "rounded-full bg-zinc-900 px-3 py-1 font-medium text-white"
                  : "rounded-full border border-zinc-200 px-3 py-1 text-zinc-600"
              }
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-start md:gap-6">
        <div className="flex flex-wrap gap-2 md:max-w-[12rem] md:flex-col md:gap-1">
          <p className="hidden text-xs font-semibold uppercase tracking-wide text-zinc-500 md:block">
            分类
          </p>
          {filterLinks.map((f) => {
            const active =
              f.key === "all" ? !activeCat : activeCat === f.key;
            return (
              <Link
                key={f.key}
                href={f.href}
                className={`rounded-full px-3 py-1.5 text-sm transition md:rounded-lg md:px-3 ${
                  active
                    ? "bg-amber-600 font-medium text-white"
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                }`}
              >
                {f.label}
              </Link>
            );
          })}
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-3 flex flex-wrap gap-2 text-xs text-zinc-600">
            <span className="rounded-md bg-zinc-100 px-2 py-1">7天无理由</span>
            <span className="rounded-md bg-zinc-100 px-2 py-1">正品保障</span>
            <span className="rounded-md bg-zinc-100 px-2 py-1">极速发货</span>
            <span className="rounded-md bg-zinc-100 px-2 py-1">会员专享价</span>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 md:gap-4">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} userLevel={MOCK_USER.level} />
            ))}
          </div>
          {list.length === 0 ? (
            <p className="py-12 text-center text-sm text-zinc-500">该分类下暂无商品（演示）。</p>
          ) : null}
        </div>
      </div>

      <section className="mt-8 rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/50 p-4 md:p-6">
        <h2 className="text-sm font-semibold text-zinc-900">购物说明（演示）</h2>
        <ul className="mt-3 space-y-2 text-sm text-zinc-600">
          <li>· 列表价为示意，结算以订单页为准；会员价随等级实时计算。</li>
          <li>· 积分抵现上限因商品而异，详情页可拖动滑块试算。</li>
          <li>· 「会员可见」商品需满足对应等级后才展示专享价格。</li>
        </ul>
      </section>
    </div>
  );
}

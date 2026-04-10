import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "./ProductDetailClient";
import {
  getProduct,
  memberPriceForUser,
  MOCK_USER,
  PRODUCT_CATEGORY_LABEL,
  PRODUCTS,
} from "@/lib/mock-data";

type Props = { params: Promise<{ id: string }> };

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const memberPrice = memberPriceForUser(product, MOCK_USER.level);
  const related = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category).slice(
    0,
    4,
  );

  return (
    <div>
      <nav className="mb-4 text-xs text-zinc-500 md:text-sm">
        <Link href="/" className="hover:text-amber-800">
          首页
        </Link>
        <span className="mx-1.5">/</span>
        <Link href="/products" className="hover:text-amber-800">
          商品
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-zinc-800">{product.title}</span>
      </nav>

      <div className="grid gap-6 md:grid-cols-2 md:gap-10 lg:gap-12">
        <div className="aspect-square rounded-2xl border border-zinc-200 bg-gradient-to-br from-zinc-100 to-zinc-200 p-6 md:aspect-[4/5]">
          <div className="flex h-full flex-col items-center justify-center text-center">
            <p className="text-sm font-medium text-zinc-500">商品主图区</p>
            <p className="mt-2 text-lg font-semibold text-zinc-800 md:text-xl">{product.title}</p>
          </div>
        </div>

        <div>
          <h1 className="text-xl font-bold text-zinc-900 md:text-3xl">{product.title}</h1>
          <p className="mt-2 text-sm text-zinc-600 md:text-base">{product.subtitle}</p>

          <div className="mt-4 flex flex-wrap items-baseline gap-4 rounded-xl border border-zinc-200 bg-white p-4">
            <div>
              <p className="text-xs text-zinc-500">售价</p>
              <p className="text-lg text-zinc-400 line-through">¥{product.salePrice}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-amber-800">你的会员价</p>
              <p className="text-2xl font-bold text-amber-900 md:text-3xl">¥{memberPrice}</p>
            </div>
            <p className="w-full text-sm text-emerald-700">
              本单积分最多可抵 {"\u00A5"}
              {product.maxPointsDeductionYuan}
            </p>
          </div>

          <div className="mt-4">
            <ProductDetailClient product={product} userLevel={MOCK_USER.level} />
          </div>

          <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50/80 p-3 text-sm text-zinc-700">
            <p className="text-xs font-medium text-zinc-500">规格（演示）</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {["黑色", "米白", "灰蓝"].map((c) => (
                <button
                  key={c}
                  type="button"
                  className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 md:text-sm"
                >
                  {c}
                </button>
              ))}
            </div>
            {product.category === "shoe" ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {["39", "40", "41", "42"].map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 md:text-sm"
                  >
                    {s}
                  </button>
                ))}
              </div>
            ) : null}
            {product.category === "apparel" ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {["S", "M", "L", "XL"].map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 md:text-sm"
                  >
                    {s}
                  </button>
                ))}
              </div>
            ) : null}
            {product.category === "acc" ? (
              <p className="mt-3 text-xs text-zinc-600">均码 / 可调节（演示）</p>
            ) : null}
            {product.category === "service" ? (
              <p className="mt-3 text-xs text-zinc-600">电子凭证 · 无需选码（演示）</p>
            ) : null}
            <p className="mt-2 text-xs text-zinc-500">尺码仅供参考，请以详情尺码表与客服说明为准。</p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/cart"
              className="flex flex-1 items-center justify-center rounded-xl border-2 border-amber-600 bg-white py-3 text-center text-sm font-semibold text-amber-800"
            >
              加入购物车
            </Link>
            <Link
              href="/checkout"
              className="flex flex-1 items-center justify-center rounded-xl bg-amber-600 py-3 text-center text-sm font-semibold text-white"
            >
              立即购买
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-zinc-200 pt-8">
        <div className="flex gap-3 overflow-x-auto border-b border-zinc-200 pb-4 text-sm md:text-base">
          <span className="shrink-0 border-b-2 border-amber-600 pb-4 font-semibold text-amber-900">
            商品详情
          </span>
          <span className="shrink-0 pb-4 text-zinc-500">规格参数</span>
          <span className="shrink-0 pb-4 text-zinc-500">评价(128)</span>
          <span className="shrink-0 pb-4 text-zinc-500">售后说明</span>
        </div>
        <div className="mt-6 max-w-none text-sm leading-relaxed text-zinc-600">
          <p>
            <strong className="text-zinc-800">图文详情（演示）</strong>
            此处为占位长文案，用于展示详情页信息架构。真实环境可接入多图轮播、面料说明、洗护建议、模特试穿等模块。
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>分类：{PRODUCT_CATEGORY_LABEL[product.category]}</li>
            <li>面料 / 材质：以实物吊牌为准（演示）</li>
            <li>产地：中国（演示）</li>
            <li>温馨提示：新鞋可能有轻微气味，属正常现象。</li>
          </ul>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-10 border-t border-zinc-200 pt-8">
          <h2 className="text-lg font-semibold text-zinc-900">同类推荐</h2>
          <p className="mt-1 text-sm text-zinc-500">同分类下更多选择（演示）</p>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {related.map((p) => (
              <Link
                key={p.id}
                href={`/products/${p.id}`}
                className="rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm transition hover:border-amber-200"
              >
                <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-zinc-100 to-zinc-200" />
                <p className="mt-2 line-clamp-2 text-sm font-medium text-zinc-900">{p.title}</p>
                <p className="mt-1 text-sm text-amber-800">
                  会员价 ¥{memberPriceForUser(p, MOCK_USER.level)}
                </p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

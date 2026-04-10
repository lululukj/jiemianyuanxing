import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { formatInt } from "@/lib/format";
import { MOCK_USER, PRODUCTS } from "@/lib/mock-data";

const QUICK_LINKS = [
  { href: "/products?cat=shoe", label: "鞋靴" },
  { href: "/products?cat=apparel", label: "服饰" },
  { href: "/products?cat=acc", label: "配件" },
  { href: "/products?cat=service", label: "服务" },
] as const;

const SERVICE_GUARANTEES = [
  { t: "7天无理由", d: "签收内可申请" },
  { t: "正品保障", d: "品牌授权链路" },
  { t: "极速发货", d: "现货48h内发出" },
  { t: "专属客服", d: "黄金会员起" },
] as const;

const PROMO_CARDS = [
  {
    title: "会员日加赠",
    desc: "指定鞋服满 399 元返双倍成长值",
    tag: "本周",
    href: "/products",
  },
  {
    title: "积分当钱花",
    desc: "结算页拖动滑块，最高按规则抵现",
    tag: "热",
    href: "/checkout",
  },
  {
    title: "洗护权益",
    desc: "到店洗护年卡支持积分兑换",
    tag: "推荐",
    href: "/points-mall",
  },
] as const;

export default function HomePage() {
  const needGrowth = MOCK_USER.growthNext - MOCK_USER.growth;
  const pct = Math.min(
    100,
    Math.round((MOCK_USER.growth / MOCK_USER.growthNext) * 100),
  );
  const exclusive = PRODUCTS.filter((p) => p.tag === "热销" || p.memberOnly).slice(0, 6);
  const guess = PRODUCTS.filter((p) => !exclusive.find((e) => e.id === p.id)).slice(0, 4);
  const trending = PRODUCTS.filter((p) => p.tag).slice(0, 3);

  return (
    <div className="space-y-6 md:space-y-10">
      <section className="overflow-hidden rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50 via-white to-orange-50 p-4 shadow-sm md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-amber-800/80 md:text-sm">
              身份识别区
            </p>
            <h1 className="mt-1 text-xl font-bold text-zinc-900 md:text-3xl">
              你好，{MOCK_USER.name}
            </h1>
            <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-zinc-700">
              <span className="rounded-full bg-amber-600 px-3 py-0.5 text-xs font-semibold text-white md:text-sm">
                {MOCK_USER.level}会员
              </span>
              <span className="text-zinc-600">
                距离「{MOCK_USER.growthLevelName}」还需{" "}
                <strong className="text-amber-800">{needGrowth}</strong> 成长值
              </span>
            </p>
          </div>
          <div className="w-full max-w-md md:w-72">
            <div className="flex justify-between text-xs text-zinc-600">
              <span>成长进度</span>
              <span>{pct}%</span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/80">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        <Link
          href="/points-mall"
          className="mt-4 flex items-center justify-between rounded-xl border border-amber-100 bg-white/70 px-4 py-3 text-sm transition hover:bg-white md:mt-6 md:max-w-xl"
        >
          <span className="font-medium text-zinc-800">积分余额</span>
          <span className="tabular-nums text-lg font-bold text-amber-800">
            {formatInt(MOCK_USER.points)}分
            <span className="ml-2 text-xs font-normal text-amber-700">去积分商城</span>
          </span>
        </Link>
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm md:p-5">
        <p className="text-xs font-medium text-zinc-500">快捷入口</p>
        <div className="mt-3 grid grid-cols-4 gap-2 md:gap-3">
          {QUICK_LINKS.map((q) => (
            <Link
              key={q.label}
              href={q.href}
              className="flex flex-col items-center justify-center rounded-xl bg-zinc-50 py-3 text-center text-sm font-medium text-zinc-800 transition hover:bg-amber-50 hover:text-amber-900"
            >
              {q.label}
            </Link>
          ))}
        </div>
      </section>

      <div className="grid gap-3 md:grid-cols-3">
        {PROMO_CARDS.map((c) => (
          <Link
            key={c.title}
            href={c.href}
            className="group rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:border-amber-200 hover:shadow-md"
          >
            <span className="inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-900">
              {c.tag}
            </span>
            <h3 className="mt-2 font-semibold text-zinc-900 group-hover:text-amber-900">{c.title}</h3>
            <p className="mt-1 text-sm text-zinc-600">{c.desc}</p>
          </Link>
        ))}
      </div>

      <section className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4">
        {SERVICE_GUARANTEES.map((s) => (
          <div
            key={s.t}
            className="rounded-2xl border border-zinc-100 bg-white px-3 py-4 text-center shadow-sm md:px-4"
          >
            <p className="text-sm font-semibold text-zinc-900">{s.t}</p>
            <p className="mt-1 text-xs text-zinc-500">{s.d}</p>
          </div>
        ))}
      </section>

      <section>
        <div className="mb-3 flex items-end justify-between gap-2 md:mb-4">
          <div>
            <h2 className="text-lg font-semibold text-zinc-900 md:text-xl">会员专享楼层</h2>
            <p className="text-xs text-zinc-500 md:text-sm">瀑布流展示 · 等级可见专享价</p>
          </div>
          <Link href="/products" className="shrink-0 text-sm font-medium text-amber-800 hover:underline">
            全部商品
          </Link>
        </div>
        <div className="columns-2 gap-3 md:columns-3 md:gap-4">
          {exclusive.map((p) => (
            <div key={p.id} className="mb-3 break-inside-avoid md:mb-4">
              <ProductCard product={p} userLevel={MOCK_USER.level} />
            </div>
          ))}
        </div>
      </section>

      {trending.length > 0 ? (
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-zinc-900 md:text-xl">榜单 · 标签精选</h2>
            <Link href="/products" className="text-sm font-medium text-amber-800 hover:underline">
              更多
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-1 md:grid md:grid-cols-3 md:overflow-visible">
            {trending.map((p) => (
              <Link
                key={p.id}
                href={`/products/${p.id}`}
                className="min-w-[200px] shrink-0 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm md:min-w-0"
              >
                <p className="text-xs font-medium text-amber-700">{p.tag}</p>
                <p className="mt-2 line-clamp-2 font-semibold text-zinc-900">{p.title}</p>
                <p className="mt-2 text-sm text-zinc-500">会员价低至 ¥{p.memberPrices.黄金} 起</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {guess.length > 0 ? (
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-zinc-900 md:text-xl">猜你喜欢</h2>
            <span className="text-xs text-zinc-400">根据浏览偏好（演示）</span>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {guess.map((p) => (
              <ProductCard key={p.id} product={p} userLevel={MOCK_USER.level} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="rounded-2xl border border-zinc-200 bg-zinc-50/80 p-4 md:p-6">
        <h2 className="text-sm font-semibold text-zinc-900 md:text-base">购物攻略（演示文案）</h2>
        <ul className="mt-3 space-y-2 text-sm text-zinc-600 md:columns-2 md:gap-8">
          <li>· 新会员首单可叠平台券与会员立减，具体以结算页为准。</li>
          <li>· 积分不会过期提醒：每月会员日有额外积分任务。</li>
          <li>· 尺码问题请先参考详情页尺码表，支持7天无理由（演示）。</li>
          <li>· 高等级会员享补货订阅与客服优先接入。</li>
        </ul>
      </section>

      <Link
        href="/member"
        className="fixed bottom-[4.5rem] right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-amber-600 text-xs font-semibold text-white shadow-lg ring-4 ring-white/80 transition hover:bg-amber-700 md:bottom-8 md:right-8 md:h-auto md:w-auto md:rounded-full md:px-5 md:py-3 md:text-sm"
      >
        <span className="text-center leading-tight md:whitespace-nowrap">
          签到
          <br className="md:hidden" />
          <span className="hidden md:inline"> / 任务</span>
        </span>
      </Link>
    </div>
  );
}

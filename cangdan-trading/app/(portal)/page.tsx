import Link from "next/link";
import { AuctionCard } from "@/components/home/auction-card";
import {
  IconBulk,
  IconClock,
  IconDocument,
  IconEye,
  IconFire,
  IconGavel,
  IconShield,
  IconTag,
  IconTrophy,
} from "@/components/home/icons";
import { ProcessStep } from "@/components/home/process-step";
import { SystemEntryCards } from "@/components/home/system-entry-cards";
import { TradingModeCard } from "@/components/home/trading-mode-card";
import { ongoingAuctionsForHome } from "@/lib/demo-data";

const tradingModes = [
  {
    href: "/auction",
    title: "在线竞拍",
    description: "实时竞价、公开透明，价高者得。",
    icon: <IconGavel className="h-full w-full" />,
  },
  {
    href: "/flash",
    title: "限时抢购",
    description: "限时专场、库存有限，先到先得。",
    icon: <IconClock className="h-full w-full" />,
  },
  {
    href: "/fixed-price",
    title: "一口价",
    description: "明码标价、无需等待，下单即发。",
    icon: <IconTag className="h-full w-full" />,
  },
  {
    href: "/bulk",
    title: "大宗交易",
    description: "大批量采购专属通道，量大价优。",
    icon: <IconBulk className="h-full w-full" />,
  },
];

const processSteps = [
  {
    step: "01",
    title: "仓单登记",
    description: "供应商货物入仓，生成标准化数字仓单，统一权属与批次。",
    icon: <IconDocument className="h-full w-full" />,
  },
  {
    step: "02",
    title: "质检估价",
    description: "专业团队验货定级，结合 AI 辅助完成市场估价与复核。",
    icon: <IconShield className="h-full w-full" />,
  },
  {
    step: "03",
    title: "上架拍卖",
    description: "设置起拍价、保证金与竞价窗口，开启多模式竞价流程。",
    icon: <IconGavel className="h-full w-full" />,
  },
  {
    step: "04",
    title: "成交交割",
    description: "竞拍成功后资金清算、费用结算与货物交付全链路协同。",
    icon: <IconTrophy className="h-full w-full" />,
  },
];

export default function HomePage() {
  return (
    <div className="bg-[#F8FAFC]">
      {/* 首屏价值主张 */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#FF9D00]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-[#0F172A]/5 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
          <p className="inline-flex rounded-full border border-[#FF9D00]/30 bg-[#FF9D00]/10 px-3 py-1 text-xs font-medium text-[#b87300]">
            高效流转库存
          </p>
          <p className="mt-6 text-sm font-medium tracking-wide text-[#0F172A]/70">
            群兴集团 · 仓单管理与拍卖平台
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
            仓单交易
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            一体化承载<strong className="font-semibold text-[#0F172A]">仓单管理系统</strong>
            （入仓、标准化仓单、质检估价）与
            <strong className="font-semibold text-[#0F172A]">拍卖系统</strong>
            （竞价、保证金、成交订单），服务总部与供应商全链路协同。
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/seller/receipts/new"
              className="inline-flex items-center justify-center rounded-xl bg-[#FF9D00] px-6 py-3 text-sm font-semibold text-[#0F172A] shadow-sm transition hover:bg-[#ffb033]"
            >
              我要卖货
            </Link>
            <Link
              href="/auction"
              className="inline-flex items-center justify-center rounded-xl border-2 border-[#0F172A] bg-transparent px-6 py-3 text-sm font-semibold text-[#0F172A] transition hover:bg-[#0F172A] hover:text-white"
            >
              我要竞拍
            </Link>
            <Link
              href="/modes"
              className="inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-[#0F172A] underline-offset-4 hover:underline"
            >
              了解交易模式
            </Link>
          </div>
        </div>
      </section>

      {/* 两大子系统入口 */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#0F172A] sm:text-3xl">业务入口</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600">
            供应商端、拍卖前台与总部仓单后台；后台含审核、质检估价、上架策略与操作日志。
          </p>
        </div>
        <div className="mt-8">
          <SystemEntryCards />
        </div>
      </section>

      {/* 四种交易模式 */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#0F172A] sm:text-3xl">多模式交易</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600">
            覆盖竞拍、抢购、一口价与大宗，匹配不同库存类型与成交节奏。
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tradingModes.map((m) => (
            <TradingModeCard
              key={m.href}
              href={m.href}
              title={m.title}
              description={m.description}
              icon={m.icon}
            />
          ))}
        </div>
      </section>

      {/* 拍卖系统 · 正在进行的拍卖 */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-3xl bg-[#1A1D2E] p-5 sm:p-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#F5A623]/90">
                  拍卖系统
                </p>
                <h2 className="mt-2 flex flex-wrap items-center gap-2 text-2xl font-bold text-white sm:text-3xl">
                  <IconFire className="h-7 w-7 text-[#F5A623]" />
                  正在进行的拍卖
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  实时更新，把握最佳出价时机；场次与标的可对接运营后台配置。
                </p>
              </div>
              <Link
                href="/auction"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#F5A623] px-5 py-2.5 text-sm font-semibold text-[#1A1D2E] transition hover:bg-[#e09420]"
              >
                <IconEye className="h-4 w-4" />
                查看全部拍卖
              </Link>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {ongoingAuctionsForHome.map(({ id, ...card }) => (
                <AuctionCard key={id} {...card} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 仓单拍卖流程 */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#0F172A] sm:text-3xl">仓单管理与拍卖 · 全流程</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600">
            仓单系统沉淀货权与质检结果，拍卖系统完成竞价与订单；四步闭环贯通两大子系统。
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((s) => (
            <ProcessStep
              key={s.step}
              step={s.step}
              title={s.title}
              description={s.description}
              icon={s.icon}
            />
          ))}
        </div>
        <div className="mt-8 text-center text-sm text-slate-600">
          更多说明见{" "}
          <Link href="/help" className="font-semibold text-[#FF9D00] hover:underline">
            流程与帮助中心
          </Link>
        </div>
      </section>

      {/* 底部 CTA */}
      <section className="border-t border-slate-200/80 bg-gradient-to-r from-[#c81e1e] via-[#e85d04] to-[#FF9D00] px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">开启您的库存变现之旅</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/90">
            供应商一键登记入仓，买家参与竞价成交，平台统一清算与交割协同。
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/seller/receipts/new"
              className="inline-flex min-w-[140px] items-center justify-center rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-[#0F172A] shadow-lg transition hover:bg-slate-100"
            >
              我要卖货
            </Link>
            <Link
              href="/auction"
              className="inline-flex min-w-[140px] items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#1e293b]"
            >
              <IconGavel className="h-5 w-5 text-[#FF9D00]" />
              我要竞拍
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

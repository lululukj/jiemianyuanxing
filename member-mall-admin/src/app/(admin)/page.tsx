import Link from "next/link";
import { PageHeader } from "@/components/admin/page-header";
import { StatCard } from "@/components/admin/stat-card";

const quickLinks = [
  {
    href: "/mall/products",
    title: "商品管理",
    desc: "会员价、积分规则、可见范围",
  },
  {
    href: "/mall/categories",
    title: "类目管理",
    desc: "类目树、积分策略黑名单",
  },
  { href: "/orders", title: "订单列表", desc: "改价、退款积分、发货分流" },
  {
    href: "/orders/after-sales",
    title: "售后工单",
    desc: "退换货、仅退款、状态流转",
  },
  { href: "/members", title: "会员管理", desc: "查询、冻结、等级与标签" },
  {
    href: "/members/tier-rules",
    title: "评级规则",
    desc: "成长值、升降级、权益矩阵",
  },
  { href: "/members/tags", title: "会员标签", desc: "圈选、规则标签、重算任务" },
  { href: "/members/points", title: "积分管理", desc: "流水、手工调整、风控" },
  { href: "/marketing", title: "卡券 / 促销", desc: "券、多倍积分、限时购" },
  { href: "/analytics", title: "商城看板", desc: "会员转化、积分兑换、流量归因" },
  {
    href: "/system/audit",
    title: "操作审计",
    desc: "关键操作留痕与导出",
  },
];

export default function AdminHomePage() {
  return (
    <>
      <PageHeader
        title="总览"
        description="按业务模块快速进入配置与查询。以下为演示指标，可对接真实看板接口。"
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="今日成交额" value="¥ 128,430" hint="含积分抵扣部分" />
        <StatCard label="待发货" value="37" hint="普通商品 28 · 积分赠品 9" />
        <StatCard label="积分发放" value="+ 52,100" hint="今日净增（含冲正）" />
        <StatCard label="风控待处理" value="3" hint="异常兑换 / 批量注册" />
      </div>
      <section className="mt-8">
        <h2 className="mb-3 text-sm font-medium text-zinc-700 dark:text-zinc-300">
          模块入口
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {quickLinks.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <span className="font-medium text-zinc-900 dark:text-zinc-50">
                  {item.title}
                </span>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  {item.desc}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

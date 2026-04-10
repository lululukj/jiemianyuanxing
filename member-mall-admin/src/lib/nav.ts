export type NavLinkItem = { label: string; href: string };

export type NavGroup = {
  title: string | null;
  items: NavLinkItem[];
};

export const navGroups: NavGroup[] = [
  { title: null, items: [{ label: "总览", href: "/" }] },
  {
    title: "商城运营",
    items: [
      { label: "商品管理", href: "/mall/products" },
      { label: "类目管理", href: "/mall/categories" },
    ],
  },
  {
    title: "订单管理",
    items: [
      { label: "订单列表", href: "/orders" },
      { label: "售后工单", href: "/orders/after-sales" },
    ],
  },
  {
    title: "会员中心",
    items: [
      { label: "会员管理", href: "/members" },
      { label: "邀请会员", href: "/members/invite" },
      { label: "资格审核", href: "/members/review" },
      { label: "评级规则", href: "/members/tier-rules" },
      { label: "会员标签", href: "/members/tags" },
      { label: "积分管理", href: "/members/points" },
    ],
  },
  {
    title: "营销中心",
    items: [{ label: "卡券 / 促销", href: "/marketing" }],
  },
  {
    title: "数据分析",
    items: [{ label: "商城看板", href: "/analytics" }],
  },
  {
    title: "系统",
    items: [{ label: "操作审计", href: "/system/audit" }],
  },
];

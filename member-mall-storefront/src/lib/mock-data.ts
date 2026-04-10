export type MemberLevel = "普通" | "白银" | "黄金" | "铂金";

export const MOCK_USER = {
  name: "陈晨",
  level: "黄金" as MemberLevel,
  levelIndex: 2,
  points: 3280,
  growth: 12500,
  growthNext: 20000,
  growthLevelName: "铂金会员",
};

/** 商品分类：用于列表筛选演示 */
export type ProductCategory = "shoe" | "apparel" | "acc" | "service";

export type Product = {
  id: string;
  title: string;
  subtitle: string;
  category: ProductCategory;
  salePrice: number;
  memberPrices: Record<MemberLevel, number>;
  maxPointsDeductionYuan: number;
  memberOnly: boolean;
  exclusiveLevels?: MemberLevel[];
  tag?: string;
};

export const PRODUCT_CATEGORY_LABEL: Record<ProductCategory, string> = {
  shoe: "鞋靴",
  apparel: "服饰",
  acc: "配件",
  service: "服务",
};

export const PRODUCTS: Product[] = [
  {
    id: "1",
    title: "男子复古慢跑鞋",
    subtitle: "牛剖层革 + 透气网面 · 多色可选",
    category: "shoe",
    salePrice: 599,
    memberPrices: { 普通: 599, 白银: 549, 黄金: 499, 铂金: 469 },
    maxPointsDeductionYuan: 80,
    memberOnly: false,
    tag: "热销",
  },
  {
    id: "2",
    title: "女子厚底老爹鞋",
    subtitle: "黄金/铂金会员专属配色 · 轻量发泡底",
    category: "shoe",
    salePrice: 899,
    memberPrices: { 普通: 899, 白银: 829, 黄金: 759, 铂金: 699 },
    maxPointsDeductionYuan: 100,
    memberOnly: true,
    exclusiveLevels: ["黄金", "铂金"],
    tag: "会员可见",
  },
  {
    id: "3",
    title: "重磅纯棉连帽卫衣",
    subtitle: "落肩版型 · 春秋单穿叠穿皆可",
    category: "apparel",
    salePrice: 399,
    memberPrices: { 普通: 399, 白银: 369, 黄金: 339, 铂金: 319 },
    maxPointsDeductionYuan: 50,
    memberOnly: false,
  },
  {
    id: "4",
    title: "专业跑步袜礼盒（5双装）",
    subtitle: "分区缓震织法 · 训练日必备",
    category: "acc",
    salePrice: 129,
    memberPrices: { 普通: 129, 白银: 119, 黄金: 109, 铂金: 99 },
    maxPointsDeductionYuan: 18,
    memberOnly: false,
    tag: "新品",
  },
  {
    id: "5",
    title: "鞋履洗护年卡（到店）",
    subtitle: "虚拟服务 · 开卡后短信通知门店",
    category: "service",
    salePrice: 299,
    memberPrices: { 普通: 299, 白银: 279, 黄金: 259, 铂金: 239 },
    maxPointsDeductionYuan: 40,
    memberOnly: false,
  },
  {
    id: "6",
    title: "设计师联名运动挎包",
    subtitle: "铂金会员抢先购 · 可斜挎可手提",
    category: "acc",
    salePrice: 459,
    memberPrices: { 普通: 459, 白银: 429, 黄金: 399, 铂金: 359 },
    maxPointsDeductionYuan: 55,
    memberOnly: true,
    exclusiveLevels: ["铂金"],
  },
  {
    id: "7",
    title: "男子轻便综合训练鞋",
    subtitle: "室内训练 · 稳定支撑中底",
    category: "shoe",
    salePrice: 429,
    memberPrices: { 普通: 429, 白银: 399, 黄金: 369, 铂金: 349 },
    maxPointsDeductionYuan: 55,
    memberOnly: false,
    tag: "限时",
  },
  {
    id: "8",
    title: "梭织束脚运动长裤",
    subtitle: "四面弹面料 · 侧袋拉链",
    category: "apparel",
    salePrice: 269,
    memberPrices: { 普通: 269, 白银: 249, 黄金: 229, 铂金: 219 },
    maxPointsDeductionYuan: 35,
    memberOnly: false,
  },
  {
    id: "9",
    title: "夜跑反光棒球帽",
    subtitle: "可调节帽围 · 透气孔设计",
    category: "acc",
    salePrice: 99,
    memberPrices: { 普通: 99, 白银: 89, 黄金: 79, 铂金: 75 },
    maxPointsDeductionYuan: 12,
    memberOnly: false,
  },
  {
    id: "10",
    title: "防风连帽软壳外套",
    subtitle: "春秋外层 · 防泼水涂层",
    category: "apparel",
    salePrice: 529,
    memberPrices: { 普通: 529, 白银: 489, 黄金: 459, 铂金: 429 },
    maxPointsDeductionYuan: 70,
    memberOnly: false,
    tag: "主推",
  },
];

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function memberPriceForUser(product: Product, level: MemberLevel): number {
  return product.memberPrices[level];
}

export const LEVEL_ORDER: MemberLevel[] = ["普通", "白银", "黄金", "铂金"];

export const POINTS_EVENTS = [
  { id: "1", type: "earn" as const, title: "每日签到", amount: 10, at: "2026-04-10 09:12" },
  { id: "2", type: "earn" as const, title: "完成浏览任务", amount: 5, at: "2026-04-09 18:40" },
  {
    id: "3",
    type: "spend" as const,
    title: "积分商城兑换 · 咖啡券",
    amount: -500,
    at: "2026-04-08 14:22",
  },
  { id: "4", type: "earn" as const, title: "订单返积分", amount: 128, at: "2026-04-07 11:05" },
  { id: "5", type: "earn" as const, title: "评价晒单奖励", amount: 50, at: "2026-04-06 20:18" },
  { id: "6", type: "earn" as const, title: "会员日登录礼", amount: 30, at: "2026-04-05 08:01" },
  { id: "7", type: "spend" as const, title: "积分抵现 · 订单抵扣", amount: -20, at: "2026-04-04 19:33" },
  { id: "8", type: "earn" as const, title: "好友邀请奖励（到账）", amount: 200, at: "2026-04-03 12:00" },
];

export const BENEFIT_CARDS = [
  { title: "免邮券 ×3", desc: "本月剩余", unlocked: true },
  { title: "生日礼遇", desc: "生日月双倍成长值", unlocked: true },
  { title: "专属客服", desc: "黄金及以上", unlocked: true },
  { title: "线下沙龙", desc: "铂金专享活动", unlocked: false },
];

export type CouponKind = "platform" | "category" | "member";

export type Coupon = {
  id: string;
  name: string;
  kind: CouponKind;
  offYuan: number;
  threshold: number;
};

export const COUPONS: Coupon[] = [
  { id: "c1", name: "平台满减 · 满200减30", kind: "platform", offYuan: 30, threshold: 200 },
  { id: "c2", name: "数码品类券 · 满500减50", kind: "category", offYuan: 50, threshold: 500 },
  { id: "c3", name: "黄金会员专享 · 无门槛15元", kind: "member", offYuan: 15, threshold: 0 },
];

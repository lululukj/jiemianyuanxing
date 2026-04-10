/**
 * 全站演示数据（鞋服公司场景，可替换为 API）
 */
import type { AuctionCardData } from "@/components/home/auction-card";

export const AUCTION_END_AT = [
  Date.UTC(2026, 3, 18, 6, 0, 0),
  Date.UTC(2026, 3, 18, 14, 30, 0),
  Date.UTC(2026, 3, 19, 2, 15, 0),
] as const;

export const ongoingAuctionsForHome: AuctionCardData[] = [
  {
    id: "demo-1",
    href: "/auction/demo-1",
    whCode: "WH-2024-001",
    category: "Footwear",
    tag: "运动鞋",
    hot: true,
    headline: "运动鞋换季清仓专场",
    currentBid: "¥128,500",
    participants: 23,
    lotCount: 256,
    endAt: AUCTION_END_AT[0],
    location: "泉州鞋业中心仓",
  },
  {
    id: "demo-2",
    href: "/auction/demo-2",
    whCode: "WH-2024-018",
    category: "Kids",
    tag: "童装鞋",
    hot: false,
    headline: "童装鞋服春夏专场",
    currentBid: "¥86,200",
    participants: 16,
    lotCount: 800,
    endAt: AUCTION_END_AT[1],
    location: "义乌鞋服分拨仓",
  },
  {
    id: "demo-3",
    href: "/auction/demo-3",
    whCode: "WH-2024-032",
    category: "Materials",
    tag: "鞋材",
    hot: true,
    headline: "鞋材面料大宗专场",
    currentBid: "¥342,000",
    participants: 41,
    lotCount: 45,
    endAt: AUCTION_END_AT[2],
    location: "广州白云鞋服仓",
  },
];

export const auctionHallRows = [
  {
    id: "demo-1",
    code: "WH-2024-001",
    title: "运动鞋混批批次",
    price: "¥128,500",
    bidders: 28,
    ends: "见详情倒计时",
  },
  {
    id: "demo-2",
    code: "WH-2024-018",
    title: "童装鞋服",
    price: "¥86,200",
    bidders: 16,
    ends: "见详情倒计时",
  },
  {
    id: "demo-3",
    code: "WH-2024-032",
    title: "鞋材面料",
    price: "¥342,000",
    bidders: 41,
    ends: "见详情倒计时",
  },
];

export type AuctionDetailDemo = {
  title: string;
  sku: string;
  warehouse: string;
  category: string;
  currentPrice: string;
  bidStep: string;
  participants: number;
  bids: { time: string; price: string; mask: string }[];
};

const auctionDetails: Record<string, AuctionDetailDemo> = {
  "demo-1": {
    title: "运动鞋换季清仓专场",
    sku: "WR-DEMO-1",
    warehouse: "泉州鞋业中心仓",
    category: "运动鞋",
    currentPrice: "¥128,500",
    bidStep: "¥500",
    participants: 23,
    bids: [
      { time: "10:32:01", price: "¥128,500", mask: "买家 ***6" },
      { time: "10:31:44", price: "¥128,000", mask: "买家 ***2" },
      { time: "10:30:12", price: "¥127,500", mask: "买家 ***8" },
    ],
  },
  "demo-2": {
    title: "童装鞋服春夏专场",
    sku: "WR-DEMO-2",
    warehouse: "义乌鞋服分拨仓",
    category: "童装鞋服",
    currentPrice: "¥86,200",
    bidStep: "¥200",
    participants: 16,
    bids: [
      { time: "09:15:22", price: "¥86,200", mask: "买家 ***1" },
      { time: "09:14:08", price: "¥86,000", mask: "买家 ***4" },
    ],
  },
  "demo-3": {
    title: "鞋材面料大宗专场",
    sku: "WR-DEMO-3",
    warehouse: "广州白云鞋服仓",
    category: "鞋材面料",
    currentPrice: "¥342,000",
    bidStep: "¥2,000",
    participants: 41,
    bids: [
      { time: "14:02:55", price: "¥342,000", mask: "买家 ***9" },
      { time: "14:01:30", price: "¥340,000", mask: "买家 ***3" },
    ],
  },
};

export function getAuctionDetail(id: string): AuctionDetailDemo {
  return (
    auctionDetails[id] ?? {
      title: `鞋服仓单标的（${id}）`,
      sku: `WR-${id.toUpperCase()}`,
      warehouse: "泉州一号仓",
      category: "鞋服综合",
      currentPrice: "¥120,000",
      bidStep: "¥500",
      participants: 12,
      bids: [
        { time: "12:01", price: "¥119,500", mask: "买家 ***8" },
        { time: "12:00", price: "¥119,000", mask: "买家 ***2" },
      ],
    }
  );
}

export const flashProducts = [
  { id: "f-1", title: "轻跑鞋 混码混色", stock: 320, ends: "00:09:12", price: "¥89" },
  { id: "f-2", title: "帆布鞋经典款", stock: 56, ends: "01:22:40", price: "¥199" },
  { id: "f-3", title: "儿童凉鞋礼盒装", stock: 120, ends: "03:45:00", price: "¥29" },
];

export function getFlashProductById(id: string) {
  const p = flashProducts.find((x) => x.id === id);
  return (
    p ?? {
      id,
      title: `演示鞋服抢购（${id}）`,
      stock: 10,
      ends: "00:30:00",
      price: "¥99",
    }
  );
}

export const fixedPriceProducts = [
  { id: "p-1", title: "品牌运动鞋批次（仓单 WH-088）", price: "¥45,000", stock: 180 },
  { id: "p-2", title: "帆布鞋春夏整箱", price: "¥12,300", stock: 240 },
  { id: "p-3", title: "童靴防滑款（仓单）", price: "¥680", stock: 450 },
];

export function getFixedPriceProductById(id: string) {
  const p = fixedPriceProducts.find((x) => x.id === id);
  return (
    p ?? {
      id,
      title: `演示鞋服一口价（${id}）`,
      price: "¥1,000",
      stock: 1,
    }
  );
}

export const bulkLots = [
  { id: "b-1", title: "鞋用头层牛皮 · 闽粤专场", moq: "≥ 500 张", refPrice: "¥42/平方英尺" },
  { id: "b-2", title: "EVA 鞋底粒子 · 华南", moq: "≥ 20 吨", refPrice: "面议" },
  { id: "b-3", title: "鞋面飞织网布", moq: "≥ 5 万米", refPrice: "¥3.85/米" },
];

export function getBulkLotById(id: string) {
  const p = bulkLots.find((x) => x.id === id);
  return (
    p ?? {
      id,
      title: `演示鞋材大宗（${id}）`,
      moq: "≥ 1 批次",
      refPrice: "面议",
    }
  );
}

export type BuyerOrderRow = {
  id: string;
  summary: string;
  status: string;
  amount: string;
};

export const buyerOrders: BuyerOrderRow[] = [
  {
    id: "ORD-2026-0001",
    summary: "运动鞋混批 · WH-2024-001",
    status: "待交割",
    amount: "¥128,500",
  },
  {
    id: "ORD-2026-0008",
    summary: "童装鞋服 · WH-2024-018",
    status: "待付款",
    amount: "¥86,200",
  },
  {
    id: "ORD-2025-1203",
    summary: "一口价 · 帆布鞋整箱",
    status: "已完成",
    amount: "¥12,300",
  },
];

export type OrderDetailDemo = {
  orderId: string;
  wr: string;
  amount: string;
  deposit: string;
  fee: string;
  logistics: string;
};

export const orderDetails: Record<string, OrderDetailDemo> = {
  "ORD-2026-0001": {
    orderId: "ORD-2026-0001",
    wr: "WR-DEMO-1",
    amount: "¥128,500",
    deposit: "¥10,000",
    fee: "¥1,285",
    logistics: "SF1360012345678（演示）",
  },
  "ORD-2026-0008": {
    orderId: "ORD-2026-0008",
    wr: "WR-DEMO-2",
    amount: "¥86,200",
    deposit: "¥8,000",
    fee: "¥862",
    logistics: "待录入",
  },
};

export function getOrderDetail(id: string): OrderDetailDemo {
  return (
    orderDetails[id] ?? {
      orderId: id,
      wr: "WR-UNKNOWN",
      amount: "—",
      deposit: "—",
      fee: "—",
      logistics: "—",
    }
  );
}

export type SellerReceiptRow = { id: string; code: string; state: string; qty: string };

export const sellerReceipts: SellerReceiptRow[] = [
  { id: "wr-new-1", code: "WR-2026-0102", state: "待质检", qty: "1,200 双" },
  { id: "wr-088", code: "WR-2026-0088", state: "待上架", qty: "800 箱" },
  { id: "wr-071", code: "WR-2025-1201", state: "已成交", qty: "8,000 双" },
];

const sellerReceiptDetailExtra: Record<
  string,
  { warehouse: string; inspection: string; valuation: string; listing: string }
> = {
  "wr-new-1": {
    warehouse: "泉州鞋业中心仓",
    inspection: "Q-2401（平台质检中）",
    valuation: "V-0001（待确认）",
    listing: "未创建",
  },
  "wr-088": {
    warehouse: "义乌鞋服分拨仓",
    inspection: "Q-2388（已通过）",
    valuation: "V-0088（已确认）",
    listing: "L-0088（待审批）",
  },
  "wr-071": {
    warehouse: "广州白云鞋服仓",
    inspection: "—",
    valuation: "—",
    listing: "—",
  },
};

export type SellerReceiptDetailDemo = {
  code: string;
  warehouse: string;
  state: string;
  qty: string;
  inspection: string;
  valuation: string;
  listing: string;
};

export function getSellerReceiptDetail(id: string): SellerReceiptDetailDemo {
  const row = sellerReceipts.find((r) => r.id === id);
  const extra = sellerReceiptDetailExtra[id];
  if (!row) {
    return {
      code: `WR-${id.toUpperCase()}`,
      warehouse: "泉州一号仓",
      state: "待质检",
      qty: "—",
      inspection: "—",
      valuation: "—",
      listing: "—",
    };
  }
  return {
    code: row.code,
    warehouse: extra?.warehouse ?? "—",
    state: row.state,
    qty: row.qty,
    inspection: extra?.inspection ?? "—",
    valuation: extra?.valuation ?? "—",
    listing: extra?.listing ?? "—",
  };
}

export const sellerSalesRows = [
  { id: "SO-2026-0001", line: "待交割 · ¥128,500", linkOrder: "ORD-2026-0001" },
  { id: "SO-2025-1188", line: "已完成 · ¥56,000", linkOrder: "ORD-2025-1203" },
];

export const sellerDashboardStats = {
  pendingInbound: "2",
  pendingInspection: "3",
  trading: "5",
};

export const messagesDemo = [
  {
    id: "m1",
    title: "竞拍即将结束",
    time: "10:28",
    preview: "您关注的 WH-2024-001 运动鞋专场将在 30 分钟内截拍。",
  },
  {
    id: "m2",
    title: "订单待付款",
    time: "昨天",
    preview: "订单 ORD-2026-0008 请在 24 小时内完成付款。",
  },
  {
    id: "m3",
    title: "质检结果已出",
    time: "04-08",
    preview: "仓单 WR-2026-0102（步云鞋服）质检已完成，请确认估价。",
  },
];

export const accountSummaryDemo = {
  balance: "128,600.00",
  frozen: "18,000.00",
};

export const walletTransactions = [
  { time: "2026-04-09 10:20", type: "保证金冻结", amount: "-¥10,000" },
  { time: "2026-04-08 16:02", type: "充值", amount: "+¥50,000" },
  { time: "2026-04-07 09:11", type: "成交款划转", amount: "-¥128,500" },
  { time: "2026-04-06 14:33", type: "退款", amount: "+¥8,000" },
];

export const settlementRows = [
  { id: "ST-2026-041", period: "2026-04-01 ~ 04-07", amount: "¥236,800", status: "已结算" },
  { id: "ST-2026-032", period: "2026-03-25 ~ 03-31", amount: "¥89,200", status: "已结算" },
];

export const warehouseInboundTasks = [
  { id: "IN-24091", line: "WR-2026-0102 · 泉州仓 · 待扫码收货", supplier: "泉州步云鞋服有限公司" },
  { id: "IN-24088", line: "WR-2026-0099 · 义乌仓 · 运输中", supplier: "温州冠领鞋业有限公司" },
];

export const warehouseOutboundRows = [
  {
    id: "DO-0001",
    line: "关联订单 ORD-2026-0001 · 待出库",
    wr: "WR-DEMO-1",
  },
  { id: "DO-0002", line: "关联订单 ORD-2025-998 · 拣货中", wr: "WR-2025-088" },
];

export const inventoryDemo = [
  { sku: "SKU-SHOE-001", name: "运动鞋混箱", qty: "2,400", zone: "A-01" },
  { sku: "SKU-KID-018", name: "童装鞋服", qty: "1,100", zone: "B-12" },
  { sku: "SKU-MAT-032", name: "鞋材面料", qty: "45 卷", zone: "C-03" },
];

export const adminUsersRows = [
  { name: "泉州步云鞋服有限公司", role: "供应商", status: "已认证" },
  { name: "浙南鞋服集采中心", role: "买家", status: "已认证" },
  { name: "operator@qx", role: "运营", status: "启用" },
  { name: "wh_quanzhou", role: "仓储协同", status: "启用" },
];

export const adminReceiptsRows = [
  { code: "WR-2026-0102", supplier: "步云鞋服", state: "待审核", time: "2026-04-09 09:12" },
  { code: "WR-2026-0099", supplier: "冠领鞋业", state: "已通过", time: "2026-04-08 17:40" },
];

export const adminOrdersRows = [
  { id: "ORD-2026-0001", buyer: "浙南***", amount: "¥128,500", state: "待交割" },
  { id: "ORD-2026-0008", buyer: "粤东***", amount: "¥86,200", state: "待付款" },
];

export const adminAuctionSessions = [
  { name: "春季运动鞋专场", start: "2026-04-10 10:00", end: "2026-04-12 18:00", lots: 12 },
  { name: "童装鞋服清仓周", start: "2026-04-15 09:00", end: "2026-04-20 18:00", lots: 8 },
];

export const receiptConsoleReceiptRows = [
  { code: "WR-2026-0102", supplier: "泉州步云鞋服有限公司", state: "待审核", time: "2026-04-09 09:12" },
  { code: "WR-2026-0099", supplier: "温州冠领鞋业有限公司", state: "质检中", time: "2026-04-08 17:40" },
  { code: "WR-2026-0081", supplier: "穗城鞋材有限公司", state: "待上架", time: "2026-04-07 11:05" },
];

export const receiptConsoleLogs = [
  {
    id: "1",
    time: "2026-04-09 10:32:18",
    operator: "admin@qx",
    module: "仓单审核",
    action: "通过 WR-2026-0099 登记（步云鞋服）",
    ip: "10.0.0.12",
  },
  {
    id: "2",
    time: "2026-04-09 10:28:05",
    operator: "operator01",
    module: "质检估价",
    action: "更新 Q-0001 质检项「成鞋外观/耐折」",
    ip: "10.0.0.12",
  },
  {
    id: "3",
    time: "2026-04-09 09:55:41",
    operator: "system",
    module: "系统",
    action: "同步主数据「鞋服品类」缓存",
    ip: "127.0.0.1",
  },
  {
    id: "4",
    time: "2026-04-08 16:20:00",
    operator: "reviewer02",
    module: "上架策略",
    action: "驳回 WR-2026-0077 运动鞋起拍价修改",
    ip: "10.0.0.18",
  },
];

export const inspectionTasksDemo = [
  { id: "Q-2401", wr: "WR-2026-0102", grade: "A", assignee: "质检组 A", state: "待录入" },
  { id: "Q-2398", wr: "WR-2026-0099", grade: "—", assignee: "质检组 B", state: "复核中" },
];

export const listingQueueDemo = [
  { id: "L-0091", wr: "WR-2026-0081", mode: "竞拍", startPrice: "¥200,000", state: "待审批" },
  { id: "L-0088", wr: "WR-2025-1201", mode: "一口价", startPrice: "¥56,000", state: "已通过" },
];

/** 仓单后台首页数字卡片（演示） */
export const receiptConsoleStats = {
  pendingAudit: receiptConsoleReceiptRows.filter((r) => r.state === "待审核").length,
  inspectionTodo: inspectionTasksDemo.length,
  listingPending: listingQueueDemo.filter((l) => l.state === "待审批").length,
  logCount: receiptConsoleLogs.length,
} as const;

export const logisticsNodesDemo = [
  { step: "已揽收", time: "2026-04-09 10:00", done: true },
  { step: "在途", time: "2026-04-09 14:20", done: true },
  { step: "到达分拨", time: "2026-04-09 18:05", done: true },
  { step: "派送中", time: "—", done: false },
  { step: "已签收", time: "—", done: false },
];

export const inspectionQueueSeller = [
  { id: "Q-2401", wr: "WR-2026-0102", state: "平台质检中" },
  { id: "Q-2388", wr: "WR-2025-1101", state: "估价待确认" },
];

export const adminReportKpis = [
  { label: "本周 GMV", value: "¥2,408,600", hint: "环比 +12%" },
  { label: "成交订单", value: "186", hint: "含竞价/一口价/大宗" },
  { label: "近 7 日活跃用户", value: "1,240", hint: "含买家与鞋服供应商" },
];

export const adminRiskAlerts = [
  { id: "R-2401", level: "高" as const, summary: "同一账号 5 分钟内连续出价 12 次" },
  { id: "R-2398", level: "中" as const, summary: "大额退款申请 · ORD-2026-0008" },
];

export const adminMessageTemplates = [
  { id: "T-01", name: "竞拍截拍提醒", channel: "站内信" },
  { id: "T-02", name: "订单待付款", channel: "短信" },
  { id: "T-03", name: "质检结果通知", channel: "企微" },
];

export const adminReconciliationRows = [
  {
    id: "RC-2026-041",
    period: "2026-04-01 ~ 04-07",
    party: "泉州步云鞋服有限公司",
    amount: "¥236,800",
    status: "已对账",
  },
  {
    id: "RC-2026-032",
    period: "2026-03-25 ~ 03-31",
    party: "浙南鞋服集采中心",
    amount: "¥89,200",
    status: "待开票",
  },
];

export const adminContentSlots = [
  { slot: "首页 Banner", value: "春季运动鞋专场", status: "生效中" },
  { slot: "推荐专场", value: "童装鞋服清仓周", status: "排期" },
  { slot: "帮助中心链接", value: "/help", status: "生效中" },
];

export const adminBidMonitoringEvents = [
  { id: "B-001", summary: "流拍 · WH-2024-099 · 无人出价", time: "2026-04-08 18:00" },
  { id: "B-002", summary: "异常加价 · demo-1 · 已人工复核", time: "2026-04-09 10:32" },
];

export const adminMasterDataCategories = [
  { code: "CAT-FW", name: "运动鞋", items: 12 },
  { code: "CAT-KIDS", name: "童装鞋", items: 28 },
  { code: "CAT-MAT", name: "鞋材辅料", items: 9 },
];

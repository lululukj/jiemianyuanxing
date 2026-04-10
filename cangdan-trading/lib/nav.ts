export type NavItem = {
  href: string;
  label: string;
  children?: NavItem[];
};

export const portalNav: NavItem[] = [
  { href: "/platform", label: "平台概览" },
  { href: "/modes", label: "交易模式" },
  { href: "/auction", label: "拍卖大厅" },
  { href: "/flash", label: "限时抢购" },
  { href: "/fixed-price", label: "一口价" },
  { href: "/bulk", label: "大宗" },
  { href: "/help", label: "流程与帮助" },
  { href: "/receipt-console", label: "仓单后台" },
];

export const sellerNav: NavItem[] = [
  { href: "/seller", label: "工作台" },
  { href: "/seller/receipts", label: "我的仓单" },
  { href: "/seller/receipts/new", label: "登记新仓单" },
  { href: "/seller/inspection", label: "质检与估价" },
  { href: "/seller/listing", label: "上架配置" },
  { href: "/seller/sales", label: "销售与结算" },
];

export const adminNav: NavItem[] = [
  { href: "/admin", label: "总览" },
  { href: "/admin/users", label: "用户与认证" },
  { href: "/admin/receipts", label: "仓单与审核" },
  { href: "/admin/auctions", label: "拍卖系统 · 场次" },
  { href: "/admin/monitoring", label: "出价监控" },
  { href: "/admin/orders", label: "订单与异常" },
  { href: "/admin/content", label: "内容与展位" },
  { href: "/admin/master-data", label: "主数据与费率" },
  { href: "/admin/risk", label: "风控与审计" },
  { href: "/admin/reports", label: "报表" },
  { href: "/admin/reconciliation", label: "对账与发票" },
  { href: "/admin/messages", label: "消息模板" },
];

export const warehouseNav: NavItem[] = [
  { href: "/warehouse", label: "总览" },
  { href: "/warehouse/inbound", label: "入库协同" },
  { href: "/warehouse/outbound", label: "出库与交割" },
  { href: "/warehouse/inventory", label: "库存视图" },
];

/** 仓单系统专用后台（总部/运营：仓单全链路 + 操作日志） */
export const receiptConsoleNav: NavItem[] = [
  { href: "/receipt-console", label: "总览" },
  { href: "/receipt-console/receipts", label: "仓单与审核" },
  { href: "/receipt-console/inspection", label: "质检与估价" },
  { href: "/receipt-console/listing", label: "上架与策略" },
  { href: "/receipt-console/logs", label: "操作日志" },
  { href: "/receipt-console/settings", label: "系统配置" },
];

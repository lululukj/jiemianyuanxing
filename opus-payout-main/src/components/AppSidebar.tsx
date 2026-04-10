import {
  ArrowLeftRight,
  ShoppingCart,
  Landmark,
  BookOpen,
  FileText,
  Users,
  Shield,
  Settings,
  LayoutDashboard,
  ChevronDown,
  ListOrdered,
  RotateCcw,
  CheckSquare,
  Monitor,
  QrCode,
  Smartphone,
  Radio,
  Network,
  Key,
  ScrollText,
  Wallet,
  ArrowRightLeft,
  FileSearch,
  AlertCircle,
  Split,
  Calculator,
  BarChart3,
  FileBarChart,
  Layers,
  Handshake,
  Receipt,
  UserCheck,
  CreditCard,
  ShieldCheck,
  Workflow,
  Activity,
  Bell,
  Radar,
  ShieldAlert,
  ClipboardCheck,
  Scale,
  FileUp,
  Coins,
  Waypoints,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const menuGroups = [
  {
    label: "交易管理",
    icon: ArrowLeftRight,
    items: [
      { title: "交易订单管理", url: "/transactions/orders", icon: ListOrdered },
      { title: "退款订单列表", url: "/transactions/refunds", icon: RotateCcw },
      { title: "退款审核", url: "/transactions/refund-review", icon: CheckSquare },
    ],
  },
  {
    label: "收银管理",
    icon: ShoppingCart,
    items: [
      { title: "收银台配置", url: "/checkout/config", icon: Monitor },
      { title: "支付方式管理", url: "/checkout/payment-methods", icon: Coins },
      { title: "路由与通道管理", url: "/checkout/routing-channels", icon: Waypoints },
      { title: "聚合码管理", url: "/checkout/qr-codes", icon: QrCode },
      { title: "小程序管理", url: "/checkout/mini-programs", icon: Smartphone },
      { title: "其他渠道管理", url: "/checkout/other-channels", icon: Radio },
    ],
  },
  {
    label: "资金渠道管理",
    icon: Landmark,
    items: [
      { title: "渠道列表", url: "/channels/list", icon: Network },
      { title: "渠道路由规则", url: "/channels/routing", icon: ArrowRightLeft },
      { title: "密钥证书管理", url: "/channels/certificates", icon: Key },
      { title: "渠道接口日志", url: "/channels/logs", icon: ScrollText },
    ],
  },
  {
    label: "账务与清结算",
    icon: BookOpen,
    items: [
      { title: "账户管理", url: "/settlement/accounts", icon: Wallet },
      { title: "账户流水", url: "/settlement/transactions", icon: ArrowRightLeft },
      { title: "对账任务管理", url: "/settlement/reconciliation", icon: FileSearch },
      { title: "差错处理", url: "/settlement/errors", icon: AlertCircle },
      { title: "分账管理", url: "/settlement/split", icon: Split },
      { title: "结算管理", url: "/settlement/settle", icon: Calculator },
      { title: "科目余额表", url: "/settlement/balance", icon: BarChart3 },
      { title: "核算报表", url: "/settlement/reports", icon: FileBarChart },
    ],
  },
  {
    label: "支付产品与合约",
    icon: FileText,
    items: [
      { title: "产品模板管理", url: "/products/templates", icon: Layers },
      { title: "签约管理", url: "/products/contracts", icon: Handshake },
      { title: "计费规则配置", url: "/products/billing", icon: Receipt },
    ],
  },
  {
    label: "客户管理",
    icon: Users,
    items: [
      { title: "商户/会员管理", url: "/customers/merchants", icon: UserCheck },
      { title: "卡管理", url: "/customers/cards", icon: CreditCard },
    ],
  },
  {
    label: "权限管理",
    icon: Shield,
    items: [
      { title: "角色权限", url: "/permissions/roles", icon: ShieldCheck },
    ],
  },
  {
    label: "风控系统",
    icon: Radar,
    items: [
      { title: "交易反欺诈", url: "/risk/anti-fraud", icon: ShieldAlert },
      { title: "风控审核中心", url: "/risk/review-center", icon: ClipboardCheck },
      { title: "反洗钱系统", url: "/risk/aml", icon: Scale },
      { title: "监管上报", url: "/risk/regulatory-reporting", icon: FileUp },
    ],
  },
  {
    label: "系统运营",
    icon: Settings,
    items: [
      { title: "流程编排", url: "/operations/workflow", icon: Workflow },
      { title: "运营监控大盘", url: "/operations/dashboard", icon: Activity },
      { title: "告警配置", url: "/operations/alerts", icon: Bell },
    ],
  },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <div className={`px-4 py-5 ${collapsed ? "px-2" : ""}`}>
          {collapsed ? (
            <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center">
              <span className="text-sidebar-primary-foreground font-bold text-sm">P</span>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center shrink-0">
                <span className="text-sidebar-primary-foreground font-bold text-sm">P</span>
              </div>
              <div>
                <h1 className="text-sidebar-accent-foreground font-semibold text-sm leading-tight">群兴支付中心</h1>
                <p className="text-sidebar-foreground text-xs">管理后台</p>
              </div>
            </div>
          )}
        </div>

        {/* Dashboard link */}
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <NavLink
                    to="/"
                    end
                    className="hover:bg-sidebar-accent transition-colors"
                    activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                  >
                    <LayoutDashboard className="mr-2 h-4 w-4 shrink-0" />
                    {!collapsed && <span>工作台</span>}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Module groups */}
        {menuGroups.map((group) => {
          const isGroupActive = group.items.some((item) => location.pathname.startsWith(item.url));
          return (
            <Collapsible key={group.label} defaultOpen={isGroupActive}>
              <SidebarGroup>
                <CollapsibleTrigger className="w-full">
                  <SidebarGroupLabel className="text-sidebar-foreground/70 text-xs uppercase tracking-wider cursor-pointer hover:text-sidebar-foreground flex items-center justify-between w-full pr-2">
                    <span className="flex items-center gap-2">
                      <group.icon className="h-3.5 w-3.5" />
                      {!collapsed && group.label}
                    </span>
                    {!collapsed && <ChevronDown className="h-3 w-3 transition-transform duration-200 group-data-[state=open]:rotate-180" />}
                  </SidebarGroupLabel>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {group.items.map((item) => (
                        <SidebarMenuItem key={item.title}>
                          <SidebarMenuButton asChild>
                            <NavLink
                              to={item.url}
                              className="hover:bg-sidebar-accent transition-colors"
                              activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                            >
                              <item.icon className="mr-2 h-4 w-4 shrink-0" />
                              {!collapsed && <span>{item.title}</span>}
                            </NavLink>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </CollapsibleContent>
              </SidebarGroup>
            </Collapsible>
          );
        })}
      </SidebarContent>
    </Sidebar>
  );
}

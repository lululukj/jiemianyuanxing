import {
  FileCheck, UserPlus, Star, AlertTriangle, Archive, Image, Clock,
  CheckSquare, Lock, Layers, BarChart3, Megaphone, Package,
  Heart, Bell, FileText, Users, MessageSquare, CreditCard,
  Eye, Navigation, TrendingUp, Zap, Settings, UserCog, Database,
  ChevronDown, ScrollText, Gavel, PackageCheck, ScanSearch, FileSearch, FileStack,
  ClipboardList,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const menuGroups = [
  {
    label: "品牌准入与资质审核",
    items: [
      { title: "入驻申请工作台", url: "/admission/applications", icon: FileCheck },
      { title: "邀请入驻", url: "/admission/invite", icon: UserPlus },
      { title: "品牌分级定档", url: "/admission/grading", icon: Star },
      { title: "黑名单与风险扫描", url: "/admission/blacklist", icon: AlertTriangle },
    ],
  },
  {
    label: "品牌档案与资产托管",
    items: [
      { title: "品牌基础信息库", url: "/archive/info", icon: Archive },
      { title: "品牌素材资产库", url: "/archive/assets", icon: Image },
      { title: "品牌状态变更日志", url: "/archive/changelog", icon: Clock },
    ],
  },
  {
    label: "品牌一致性管控",
    items: [
      { title: "多品牌物料审核台", url: "/consistency/material-review", icon: CheckSquare },
      { title: "关键词/图片保护", url: "/consistency/protection", icon: Lock },
      { title: "品类/渠道适用规则", url: "/consistency/rules", icon: Layers },
    ],
  },
  {
    label: "品牌商标授权",
    items: [
      { title: "商标授权申请", url: "/authorization/applications", icon: ScrollText },
      { title: "授权协议管理", url: "/authorization/agreements", icon: FileStack },
      { title: "授权规则", url: "/authorization/rules", icon: Gavel },
      { title: "已授权商品列表", url: "/authorization/products", icon: PackageCheck },
      { title: "授权产品监控", url: "/authorization/monitoring", icon: ScanSearch },
      { title: "授权数据查询", url: "/authorization/query", icon: FileSearch },
    ],
  },
  {
    label: "品牌经营与数据服务",
    items: [
      { title: "数据看板", url: "/data/dashboard", icon: BarChart3 },
      { title: "营销活动协同", url: "/data/marketing", icon: Megaphone },
      { title: "智能补货与库存预警", url: "/data/inventory", icon: Package },
    ],
  },
  {
    label: "品牌绩效与淘汰管理",
    items: [
      { title: "品牌健康度评分卡", url: "/performance/scorecard", icon: Heart },
      { title: "阈值预警与处置", url: "/performance/alerts", icon: Bell },
      { title: "合同续签/淘汰决策", url: "/performance/contracts", icon: FileText },
    ],
  },
  {
    label: "品牌关系与协同工作台",
    items: [
      { title: "品牌方联系人管理", url: "/collaboration/contacts", icon: Users },
      { title: "任务与合规通知", url: "/collaboration/tasks", icon: MessageSquare },
      { title: "对账与结算", url: "/collaboration/billing", icon: CreditCard },
    ],
  },
  {
    label: "合同管理",
    items: [{ title: "合同台账", url: "/contracts/management", icon: ClipboardList }],
  },
  {
    label: "品牌保护与风控增强",
    items: [
      { title: "品牌监控", url: "/protection/monitoring", icon: Eye },
      { title: "渠道窜货检测", url: "/protection/channel", icon: Navigation },
      { title: "舆情分品牌监控", url: "/protection/sentiment", icon: TrendingUp },
    ],
  },
  {
    label: "跨品牌联动",
    items: [
      { title: "跨品牌联动活动", url: "/cross-brand", icon: Zap },
    ],
  },
  {
    label: "系统基础设置",
    items: [
      { title: "用户与权限管理", url: "/settings/users", icon: UserCog },
      { title: "系统配置与日志", url: "/settings/config", icon: Database },
    ],
  },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <SidebarContent className="py-2">
        <div className="px-4 py-3 mb-2">
          <span className="block text-base font-semibold text-sidebar-accent-foreground truncate" title="群兴品牌管理系统">
            {collapsed ? "群兴" : "群兴品牌管理系统"}
          </span>
        </div>
        {menuGroups.map((group) => {
          const isGroupActive = group.items.some(i => location.pathname.startsWith(i.url));
          return (
            <Collapsible key={group.label} defaultOpen={isGroupActive || menuGroups.indexOf(group) < 2}>
              <SidebarGroup>
                <CollapsibleTrigger className="w-full">
                  <SidebarGroupLabel className="flex items-center justify-between cursor-pointer hover:text-sidebar-accent-foreground transition-colors">
                    {!collapsed && <span>{group.label}</span>}
                    {!collapsed && <ChevronDown className="h-3.5 w-3.5" />}
                  </SidebarGroupLabel>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {group.items.map((item) => (
                        <SidebarMenuItem key={item.url}>
                          <SidebarMenuButton asChild>
                            <NavLink to={item.url} end className="hover:bg-sidebar-accent/60" activeClassName="bg-sidebar-accent text-sidebar-primary font-medium">
                              <item.icon className="mr-2 h-4 w-4 shrink-0" />
                              {!collapsed && <span className="truncate">{item.title}</span>}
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

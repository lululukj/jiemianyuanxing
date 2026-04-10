import {
  LayoutDashboard,
  FileText,
  CreditCard,
  Building2,
  Users,
  BarChart3,
  Settings,
  ShieldCheck,
  Landmark,
  ArrowLeftRight,
  Package,
  Bell,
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
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";

const mainItems = [
  { title: "工作台", url: "/", icon: LayoutDashboard },
  { title: "融资申请", url: "/financing", icon: FileText },
  { title: "应收账款", url: "/receivables", icon: CreditCard },
  { title: "订单管理", url: "/orders", icon: Package },
];

const financeItems = [
  { title: "信用评估", url: "/credit", icon: ShieldCheck },
  { title: "资金管理", url: "/funds", icon: Landmark },
  { title: "交易记录", url: "/transactions", icon: ArrowLeftRight },
  { title: "数据报表", url: "/reports", icon: BarChart3 },
];

const systemItems = [
  { title: "企业管理", url: "/enterprise", icon: Building2 },
  { title: "用户管理", url: "/users", icon: Users },
  { title: "系统设置", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  const renderGroup = (label: string, items: typeof mainItems) => (
    <SidebarGroup>
      <SidebarGroupLabel className="text-[hsl(var(--sidebar-muted))] text-xs uppercase tracking-wider font-medium">
        {!collapsed && label}
      </SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                isActive={isActive(item.url)}
                tooltip={item.title}
              >
                <NavLink
                  to={item.url}
                  end
                  className="transition-colors"
                  activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  {!collapsed && <span>{item.title}</span>}
                </NavLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border px-4 py-5">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center shrink-0">
            <Landmark className="h-4 w-4 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <h1 className="text-sm font-bold text-sidebar-primary tracking-tight leading-snug">
                群兴供应商金融系统
              </h1>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-2">
        {renderGroup("业务中心", mainItems)}
        {renderGroup("金融服务", financeItems)}
        {renderGroup("系统管理", systemItems)}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-sidebar-accent flex items-center justify-center shrink-0">
            <span className="text-xs font-semibold text-sidebar-accent-foreground">
              管
            </span>
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <p className="text-xs font-medium text-sidebar-primary truncate">
                管理员
              </p>
              <p className="text-[10px] text-[hsl(var(--sidebar-muted))] truncate">
                admin@qx-jj.com
              </p>
            </div>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

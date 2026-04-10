import { CreditCard, FileText, Landmark, Users } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import {
  FinancingTrendChart,
  ProductDistChart,
  IndustryBarChart,
} from "@/components/DashboardCharts";
import { RecentApplications } from "@/components/RecentApplications";
import { AlertPanel } from "@/components/AlertPanel";

const Index = () => {
  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold">工作台</h1>
        <p className="text-sm text-muted-foreground">
          欢迎回来，管理员 · 今日是 2026年4月8日
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="本月融资总额"
          value="¥ 5,820万"
          change="+12.5%"
          trend="up"
          icon={Landmark}
          iconColor="hsl(215, 80%, 45%)"
        />
        <StatCard
          title="待审核申请"
          value="32笔"
          change="+8.3%"
          trend="up"
          icon={FileText}
          iconColor="hsl(25, 95%, 55%)"
        />
        <StatCard
          title="应收账款余额"
          value="¥ 2.8亿"
          change="-3.2%"
          trend="down"
          icon={CreditCard}
          iconColor="hsl(145, 65%, 42%)"
        />
        <StatCard
          title="合作企业数"
          value="1,286家"
          change="+5.7%"
          trend="up"
          icon={Users}
          iconColor="hsl(205, 85%, 55%)"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <FinancingTrendChart />
        </div>
        <ProductDistChart />
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <RecentApplications />
        </div>
        <div className="space-y-4">
          <AlertPanel />
        </div>
      </div>
    </div>
  );
};

export default Index;

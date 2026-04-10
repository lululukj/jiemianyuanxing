import { AdminLayout } from "@/components/AdminLayout";
import { StatCard } from "@/components/StatCard";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeftRight, DollarSign, Users, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const recentTransactions = [
  { id: "TXN20240401001", amount: "¥12,800.00", merchant: "晋江市恒锐鞋业有限公司", status: "成功", time: "14:32:05" },
  { id: "TXN20240401002", amount: "¥32,000.50", merchant: "晋江佰盛鞋服科技有限公司", status: "成功", time: "14:28:11" },
  { id: "TXN20240401003", amount: "¥45,600.00", merchant: "福建晋江荣发体育用品有限公司", status: "处理中", time: "14:25:33" },
  { id: "TXN20240401004", amount: "¥28,900.00", merchant: "晋江市凯盛鞋塑有限公司", status: "待支付", time: "14:20:18" },
  { id: "TXN20240401005", amount: "¥6,750.00", merchant: "晋江腾达鞋服科技有限公司", status: "成功", time: "14:15:42" },
];

const Dashboard = () => {
  return (
    <AdminLayout>
      <PageHeader title="工作台" description="群兴支付中心运营数据概览" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title="今日交易额" value="¥2,458万" change="↑ 12.5% 较昨日" changeType="up" icon={DollarSign} />
        <StatCard title="交易笔数" value="186,432" change="↑ 8.3% 较昨日" changeType="up" icon={ArrowLeftRight} />
        <StatCard title="活跃商户" value="12,847" change="↑ 2.1% 较上周" changeType="up" icon={Users} />
        <StatCard title="交易成功率" value="99.87%" change="↓ 0.02% 较昨日" changeType="down" icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">最近交易</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentTransactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div className="flex-1">
                    <p className="text-sm font-medium font-mono">{tx.id}</p>
                    <p className="text-xs text-muted-foreground">{tx.merchant} · {tx.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{tx.amount}</p>
                    <Badge variant={tx.status === "成功" ? "default" : tx.status === "失败" ? "destructive" : "secondary"} className="text-xs">
                      {tx.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">系统状态</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: "支付网关", status: "正常", icon: CheckCircle },
              { name: "清算引擎", status: "正常", icon: CheckCircle },
              { name: "风控系统", status: "告警", icon: AlertTriangle },
              { name: "对账服务", status: "正常", icon: CheckCircle },
            ].map((s) => (
              <div key={s.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <s.icon className={`h-4 w-4 ${s.status === "正常" ? "text-success" : "text-warning"}`} />
                  <span className="text-sm">{s.name}</span>
                </div>
                <Badge variant={s.status === "正常" ? "default" : "secondary"}>{s.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;

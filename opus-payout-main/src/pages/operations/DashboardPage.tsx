import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Server, AlertTriangle, CheckCircle, Clock, Zap } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const services = [
  { name: "支付网关", status: "正常", uptime: "99.99%", qps: 12500, latency: "45ms" },
  { name: "收银台服务", status: "正常", uptime: "99.98%", qps: 8200, latency: "38ms" },
  { name: "清算引擎", status: "正常", uptime: "99.95%", qps: 3400, latency: "120ms" },
  { name: "风控引擎", status: "告警", uptime: "99.90%", qps: 6800, latency: "85ms" },
  { name: "通知服务", status: "正常", uptime: "99.99%", qps: 15000, latency: "12ms" },
];

const DashboardPage = () => (
  <AdminLayout>
    <PageHeader title="运营监控大盘" description="实时监控系统运行状态" />
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <StatCard title="系统QPS" value="46,900" icon={Zap} />
      <StatCard title="平均延迟" value="52ms" icon={Clock} />
      <StatCard title="成功率" value="99.97%" icon={CheckCircle} />
      <StatCard title="活跃告警" value="2" icon={AlertTriangle} />
    </div>

    <Card>
      <CardHeader><CardTitle className="text-base">服务状态</CardTitle></CardHeader>
      <CardContent>
        <div className="space-y-4">
          {services.map((s) => (
            <div key={s.name} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-3">
                <Server className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium text-sm">{s.name}</p>
                  <p className="text-xs text-muted-foreground">可用率: {s.uptime}</p>
                </div>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div className="text-center">
                  <p className="text-muted-foreground text-xs">QPS</p>
                  <p className="font-medium">{s.qps.toLocaleString()}</p>
                </div>
                <div className="text-center">
                  <p className="text-muted-foreground text-xs">延迟</p>
                  <p className="font-medium">{s.latency}</p>
                </div>
                <Badge variant={s.status === "正常" ? "default" : "destructive"}>{s.status}</Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default DashboardPage;

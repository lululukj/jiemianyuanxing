import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Activity, Server, AlertCircle, Clock } from "lucide-react";

const logs = [
  { time: "14:32:05", level: "INFO", module: "支付网关", message: "渠道路由切换: 微信支付 → 备用通道", operator: "系统" },
  { time: "14:28:11", level: "WARN", message: "支付宝渠道响应延迟 >500ms", module: "监控", operator: "系统" },
  { time: "14:25:33", level: "INFO", module: "清算引擎", message: "T+1批次结算任务启动 (批次号: BAT20240401)", operator: "定时任务" },
  { time: "14:20:18", level: "ERROR", module: "风控系统", message: "规则引擎异常重启, 已自动恢复", operator: "系统" },
  { time: "14:15:42", level: "INFO", module: "权限中心", message: "用户 admin@pay.com 登录系统", operator: "张管理" },
  { time: "14:10:05", level: "WARN", module: "对账服务", message: "微信渠道对账文件下载超时, 重试中", operator: "系统" },
];

const tasks = [
  { name: "T+1批次结算", schedule: "每日 02:00", lastRun: "2024-04-01 02:00", duration: "45min", status: "成功" },
  { name: "渠道对账", schedule: "每日 06:00", lastRun: "2024-04-01 06:00", duration: "23min", status: "成功" },
  { name: "商户报表生成", schedule: "每日 08:00", lastRun: "2024-04-01 08:00", duration: "15min", status: "成功" },
  { name: "风控规则同步", schedule: "每小时", lastRun: "2024-04-01 14:00", duration: "2min", status: "成功" },
];

const OperationsPage = () => (
  <AdminLayout>
    <PageHeader title="系统运营" description="系统运行状态与运维管理" />

    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <StatCard title="系统可用率" value="99.99%" icon={Activity} />
      <StatCard title="运行服务" value="24/24" icon={Server} />
      <StatCard title="今日告警" value="3" icon={AlertCircle} />
      <StatCard title="平均响应" value="45ms" icon={Clock} />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">系统日志</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {logs.map((log, i) => (
              <div key={i} className="flex items-start gap-3 py-2 border-b last:border-0">
                <Badge variant={log.level === "ERROR" ? "destructive" : log.level === "WARN" ? "secondary" : "default"} className="text-xs shrink-0 mt-0.5">
                  {log.level}
                </Badge>
                <div className="flex-1 min-w-0">
                  <p className="text-sm">{log.message}</p>
                  <p className="text-xs text-muted-foreground">{log.module} · {log.time} · {log.operator}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">定时任务</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>任务名称</TableHead>
                <TableHead>调度</TableHead>
                <TableHead>耗时</TableHead>
                <TableHead>状态</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tasks.map((t, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium text-sm">{t.name}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{t.schedule}</TableCell>
                  <TableCell className="text-xs">{t.duration}</TableCell>
                  <TableCell><Badge variant="default">{t.status}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  </AdminLayout>
);

export default OperationsPage;

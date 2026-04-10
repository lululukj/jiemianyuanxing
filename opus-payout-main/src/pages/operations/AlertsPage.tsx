import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Plus } from "lucide-react";

const alertRules = [
  { id: "ALT001", name: "交易成功率低于99%", metric: "success_rate", threshold: "<99%", channel: "钉钉/短信", level: "严重", enabled: true },
  { id: "ALT002", name: "QPS超过阈值", metric: "qps", threshold: ">50000", channel: "钉钉", level: "警告", enabled: true },
  { id: "ALT003", name: "平均延迟>200ms", metric: "latency_avg", threshold: ">200ms", channel: "钉钉/邮件", level: "严重", enabled: true },
  { id: "ALT004", name: "渠道异常率>5%", metric: "channel_error_rate", threshold: ">5%", channel: "短信", level: "紧急", enabled: true },
  { id: "ALT005", name: "结算延迟", metric: "settlement_delay", threshold: ">2h", channel: "钉钉", level: "警告", enabled: false },
];

const recentAlerts = [
  { time: "2024-04-01 14:25:33", rule: "渠道异常率>5%", detail: "银联通道异常率达8.2%", level: "紧急", status: "已处理" },
  { time: "2024-04-01 12:00:00", rule: "QPS超过阈值", detail: "午高峰QPS达52,000", level: "警告", status: "已恢复" },
];

const AlertsPage = () => (
  <AdminLayout>
    <PageHeader title="告警配置" description="配置监控告警规则与通知渠道">
      <Button size="sm"><Plus className="h-4 w-4 mr-1" />新增规则</Button>
    </PageHeader>
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6">
          <h3 className="font-medium mb-4">告警规则</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>规则编号</TableHead>
                <TableHead>规则名称</TableHead>
                <TableHead>监控指标</TableHead>
                <TableHead>阈值</TableHead>
                <TableHead>通知渠道</TableHead>
                <TableHead>级别</TableHead>
                <TableHead>启用</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alertRules.map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="font-mono text-xs">{a.id}</TableCell>
                  <TableCell className="font-medium">{a.name}</TableCell>
                  <TableCell className="font-mono text-xs">{a.metric}</TableCell>
                  <TableCell>{a.threshold}</TableCell>
                  <TableCell className="text-xs">{a.channel}</TableCell>
                  <TableCell><Badge variant={a.level === "紧急" ? "destructive" : a.level === "严重" ? "default" : "secondary"}>{a.level}</Badge></TableCell>
                  <TableCell><Switch defaultChecked={a.enabled} /></TableCell>
                  <TableCell><Button variant="ghost" size="sm">编辑</Button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <h3 className="font-medium mb-4">最近告警</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>时间</TableHead>
                <TableHead>触发规则</TableHead>
                <TableHead>详情</TableHead>
                <TableHead>级别</TableHead>
                <TableHead>状态</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentAlerts.map((a, i) => (
                <TableRow key={i}>
                  <TableCell className="text-xs">{a.time}</TableCell>
                  <TableCell className="font-medium">{a.rule}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{a.detail}</TableCell>
                  <TableCell><Badge variant={a.level === "紧急" ? "destructive" : "secondary"}>{a.level}</Badge></TableCell>
                  <TableCell><Badge variant="default">{a.status}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  </AdminLayout>
);

export default AlertsPage;

import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Bell, AlertTriangle, CheckCircle } from "lucide-react";

const alerts = [
  { brand: "匹克", metric: "月销售额", threshold: "500万", current: "320万", level: "高", status: "待处置", action: "降级预警通知" },
  { brand: "361°", metric: "退货率", threshold: "<5%", current: "7.2%", level: "中", status: "待处置", action: "质量审查" },
  { brand: "鸿星尔克", metric: "合规率", threshold: ">90%", current: "84%", level: "高", status: "处理中", action: "整改通知已发" },
  { brand: "某鞋服小店", metric: "DSR评分", threshold: ">4.6", current: "4.2", level: "中", status: "已处置", action: "已约谈整改" },
];

export default function Alerts() {
  return (
    <div className="space-y-6">
      <div><h1 className="page-header">阈值预警与处置</h1><p className="page-description">监控品牌关键指标，超过阈值自动预警并跟踪处置</p></div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="stat-card"><div className="flex items-center gap-3"><AlertTriangle className="h-5 w-5 text-destructive" /><div><p className="text-2xl font-bold">2</p><p className="text-xs text-muted-foreground">高级预警</p></div></div></Card>
        <Card className="stat-card"><div className="flex items-center gap-3"><Bell className="h-5 w-5 text-warning" /><div><p className="text-2xl font-bold">3</p><p className="text-xs text-muted-foreground">待处置</p></div></div></Card>
        <Card className="stat-card"><div className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-success" /><div><p className="text-2xl font-bold">15</p><p className="text-xs text-muted-foreground">本月已处置</p></div></div></Card>
      </div>

      <Card>
        <Table>
          <TableHeader><TableRow><TableHead>品牌</TableHead><TableHead>指标</TableHead><TableHead>阈值</TableHead><TableHead>当前值</TableHead><TableHead>预警级别</TableHead><TableHead>状态</TableHead><TableHead>处置措施</TableHead><TableHead>操作</TableHead></TableRow></TableHeader>
          <TableBody>
            {alerts.map((a, i) => (
              <TableRow key={i}>
                <TableCell className="font-medium">{a.brand}</TableCell>
                <TableCell>{a.metric}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{a.threshold}</TableCell>
                <TableCell className="text-destructive font-medium">{a.current}</TableCell>
                <TableCell><span className={a.level === "高" ? "status-badge-danger" : "status-badge-warning"}>{a.level}</span></TableCell>
                <TableCell><span className={a.status === "已处置" ? "status-badge-success" : a.status === "处理中" ? "status-badge-info" : "status-badge-warning"}>{a.status}</span></TableCell>
                <TableCell className="text-sm">{a.action}</TableCell>
                <TableCell><Button variant="ghost" size="sm">处置</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Eye, AlertTriangle, Shield, ExternalLink } from "lucide-react";

const incidents = [
  { time: "2024-03-15 13:20", brand: "安踏", type: "假冒店铺", platform: "拼多多", detail: "发现3家未授权店铺使用品牌LOGO", status: "处理中" },
  { time: "2024-03-14 09:45", brand: "李宁", type: "低价窜货", platform: "淘宝", detail: "发现低于指导价30%的在售鞋款", status: "待处理" },
  { time: "2024-03-13 17:00", brand: "特步", type: "商标侵权", platform: "1688", detail: "仿冒商标用于批发鞋服", status: "已处理" },
];

export default function Monitoring() {
  return (
    <div className="space-y-6">
      <div><h1 className="page-header">品牌监控</h1><p className="page-description">全网监控品牌侵权、假冒、窜货等风险事件</p></div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="stat-card"><div className="flex items-center gap-3"><AlertTriangle className="h-5 w-5 text-destructive" /><div><p className="text-2xl font-bold">5</p><p className="text-xs text-muted-foreground">活跃风险事件</p></div></div></Card>
        <Card className="stat-card"><div className="flex items-center gap-3"><Eye className="h-5 w-5 text-primary" /><div><p className="text-2xl font-bold">128</p><p className="text-xs text-muted-foreground">监控品牌数</p></div></div></Card>
        <Card className="stat-card"><div className="flex items-center gap-3"><Shield className="h-5 w-5 text-success" /><div><p className="text-2xl font-bold">42</p><p className="text-xs text-muted-foreground">本月已处置</p></div></div></Card>
      </div>

      <Card>
        <Table>
          <TableHeader><TableRow><TableHead>发现时间</TableHead><TableHead>品牌</TableHead><TableHead>类型</TableHead><TableHead>平台</TableHead><TableHead>详情</TableHead><TableHead>状态</TableHead><TableHead>操作</TableHead></TableRow></TableHeader>
          <TableBody>
            {incidents.map((inc, i) => (
              <TableRow key={i}>
                <TableCell className="text-sm text-muted-foreground">{inc.time}</TableCell>
                <TableCell className="font-medium">{inc.brand}</TableCell>
                <TableCell><span className="status-badge-danger">{inc.type}</span></TableCell>
                <TableCell>{inc.platform}</TableCell>
                <TableCell className="text-sm max-w-[300px] truncate">{inc.detail}</TableCell>
                <TableCell><span className={inc.status === "已处理" ? "status-badge-success" : inc.status === "处理中" ? "status-badge-info" : "status-badge-warning"}>{inc.status}</span></TableCell>
                <TableCell><Button variant="ghost" size="sm"><ExternalLink className="h-4 w-4" /></Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

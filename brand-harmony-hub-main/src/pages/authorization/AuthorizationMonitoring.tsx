import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Activity, AlertTriangle, CheckCircle, ExternalLink, Shield } from "lucide-react";

const hits = [
  {
    time: "2024-03-15 14:22",
    brand: "安踏",
    sku: "AT-2024-RUN-001",
    issue: "未授权店铺使用同款主图与商标",
    channel: "拼多多",
    severity: "高" as const,
    status: "处理中" as const,
  },
  {
    time: "2024-03-15 10:05",
    brand: "李宁",
    sku: "LN-板鞋-A12",
    issue: "授权已到期仍在上架销售",
    channel: "淘宝 C 店",
    severity: "高" as const,
    status: "待处理" as const,
  },
  {
    time: "2024-03-14 17:40",
    brand: "特步",
    sku: "TB-综训-88",
    issue: "售价低于授权报备最低价 12%",
    channel: "拼多多",
    severity: "中" as const,
    status: "已通知整改" as const,
  },
  {
    time: "2024-03-14 09:15",
    brand: "361°",
    sku: "361-跑鞋-PRO",
    issue: "商品详情页商标与备案注册号不一致",
    channel: "抖音",
    severity: "中" as const,
    status: "已闭环" as const,
  },
];

const severityBadge: Record<(typeof hits)[0]["severity"], "default" | "destructive" | "secondary"> = {
  高: "destructive",
  中: "secondary",
  低: "default",
};

const statusClass: Record<(typeof hits)[0]["status"], string> = {
  处理中: "status-badge-info",
  待处理: "status-badge-warning",
  已通知整改: "status-badge-warning",
  已闭环: "status-badge-success",
};

export default function AuthorizationMonitoring() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-header">授权产品监控</h1>
        <p className="page-description">
          针对已备案 SKU 巡检：超范围使用、低价报备偏离、到期未下架、素材与注册号不一致等风险。
        </p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <Card className="stat-card">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <div>
              <p className="text-2xl font-bold">7</p>
              <p className="text-xs text-muted-foreground">待处理命中</p>
            </div>
          </div>
        </Card>
        <Card className="stat-card">
          <div className="flex items-center gap-3">
            <Activity className="h-5 w-5 text-primary" />
            <div>
              <p className="text-2xl font-bold">24</p>
              <p className="text-xs text-muted-foreground">近 7 日巡检次数</p>
            </div>
          </div>
        </Card>
        <Card className="stat-card">
          <div className="flex items-center gap-3">
            <Shield className="h-5 w-5 text-success" />
            <div>
              <p className="text-2xl font-bold">512</p>
              <p className="text-xs text-muted-foreground">在监控 SKU 数</p>
            </div>
          </div>
        </Card>
        <Card className="stat-card">
          <div className="flex items-center gap-3">
            <CheckCircle className="h-5 w-5 text-success" />
            <div>
              <p className="text-2xl font-bold">89%</p>
              <p className="text-xs text-muted-foreground">本月闭环率</p>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>发现时间</TableHead>
              <TableHead>品牌</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>问题类型</TableHead>
              <TableHead>渠道</TableHead>
              <TableHead>严重度</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {hits.map((row, i) => (
              <TableRow key={i}>
                <TableCell className="text-sm text-muted-foreground whitespace-nowrap">{row.time}</TableCell>
                <TableCell className="font-medium">{row.brand}</TableCell>
                <TableCell className="font-mono text-sm">{row.sku}</TableCell>
                <TableCell className="max-w-[280px]">{row.issue}</TableCell>
                <TableCell>{row.channel}</TableCell>
                <TableCell>
                  <Badge variant={severityBadge[row.severity]}>{row.severity}</Badge>
                </TableCell>
                <TableCell>
                  <span className={statusClass[row.status]}>{row.status}</span>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

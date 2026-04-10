import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Zap, Plus, Calendar, Users } from "lucide-react";

const activities = [
  { name: "鞋服春季焕新", brands: ["安踏", "李宁", "特步"], period: "2024-04-01 ~ 04-15", type: "联合大促", budget: "¥200万", progress: 30, status: "筹备中" },
  { name: "跑步装备周", brands: ["361°", "匹克"], period: "2024-03-25 ~ 03-31", type: "品类活动", budget: "¥80万", progress: 75, status: "进行中" },
  { name: "秋冬鞋服节", brands: ["骆驼", "奥康", "红蜻蜓"], period: "2024-01-15 ~ 02-10", type: "节日大促", budget: "¥300万", progress: 100, status: "已结束" },
];

export default function CrossBrand() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="page-header">跨品牌联动活动</h1><p className="page-description">策划与管理多品牌联合营销活动</p></div>
        <Button><Plus className="h-4 w-4 mr-1" />创建联动活动</Button>
      </div>

      <Card>
        <Table>
          <TableHeader><TableRow><TableHead>活动名称</TableHead><TableHead>参与品牌</TableHead><TableHead>活动周期</TableHead><TableHead>类型</TableHead><TableHead>预算</TableHead><TableHead>进度</TableHead><TableHead>状态</TableHead><TableHead>操作</TableHead></TableRow></TableHeader>
          <TableBody>
            {activities.map((a) => (
              <TableRow key={a.name}>
                <TableCell className="font-medium"><div className="flex items-center gap-2"><Zap className="h-4 w-4 text-accent" />{a.name}</div></TableCell>
                <TableCell><div className="flex gap-1 flex-wrap">{a.brands.map(b => <Badge key={b} variant="secondary" className="text-xs">{b}</Badge>)}</div></TableCell>
                <TableCell className="text-sm text-muted-foreground">{a.period}</TableCell>
                <TableCell><Badge variant="outline">{a.type}</Badge></TableCell>
                <TableCell>{a.budget}</TableCell>
                <TableCell><div className="flex items-center gap-2"><Progress value={a.progress} className="w-20 h-2" /><span className="text-xs">{a.progress}%</span></div></TableCell>
                <TableCell><span className={a.status === "进行中" ? "status-badge-success" : a.status === "筹备中" ? "status-badge-info" : "status-badge-neutral"}>{a.status}</span></TableCell>
                <TableCell><Button variant="ghost" size="sm">详情</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

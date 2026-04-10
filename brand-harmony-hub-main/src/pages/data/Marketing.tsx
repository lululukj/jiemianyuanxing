import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Plus, Megaphone, Calendar } from "lucide-react";

const campaigns = [
  { name: "春季鞋服焕新", brands: ["安踏", "李宁"], period: "2024-03-20 ~ 04-05", budget: "¥50万", spent: 65, status: "进行中" },
  { name: "跑步节", brands: ["安踏", "李宁", "特步"], period: "2024-03-01 ~ 03-08", budget: "¥80万", spent: 100, status: "已结束" },
  { name: "品牌日-361°", brands: ["361°"], period: "2024-04-10 ~ 04-12", budget: "¥30万", spent: 0, status: "待启动" },
];

const statusStyle: Record<string, string> = { "进行中": "status-badge-success", "已结束": "status-badge-neutral", "待启动": "status-badge-info" };

export default function Marketing() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="page-header">营销活动协同</h1><p className="page-description">管理跨品牌营销活动，协调资源与进度</p></div>
        <Button><Plus className="h-4 w-4 mr-1" />创建活动</Button>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow><TableHead>活动名称</TableHead><TableHead>参与品牌</TableHead><TableHead>活动周期</TableHead><TableHead>预算</TableHead><TableHead>进度</TableHead><TableHead>状态</TableHead><TableHead>操作</TableHead></TableRow>
          </TableHeader>
          <TableBody>
            {campaigns.map((c) => (
              <TableRow key={c.name}>
                <TableCell className="font-medium"><div className="flex items-center gap-2"><Megaphone className="h-4 w-4 text-primary" />{c.name}</div></TableCell>
                <TableCell><div className="flex gap-1 flex-wrap">{c.brands.map(b => <Badge key={b} variant="secondary" className="text-xs">{b}</Badge>)}</div></TableCell>
                <TableCell className="text-sm text-muted-foreground"><div className="flex items-center gap-1"><Calendar className="h-3 w-3" />{c.period}</div></TableCell>
                <TableCell>{c.budget}</TableCell>
                <TableCell><div className="flex items-center gap-2"><Progress value={c.spent} className="w-20 h-2" /><span className="text-xs">{c.spent}%</span></div></TableCell>
                <TableCell><span className={statusStyle[c.status]}>{c.status}</span></TableCell>
                <TableCell><Button variant="ghost" size="sm">详情</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

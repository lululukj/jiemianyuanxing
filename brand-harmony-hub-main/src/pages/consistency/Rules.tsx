import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Layers } from "lucide-react";

const rules = [
  { brand: "安踏", category: "鞋服-跑步", channels: ["天猫", "京东", "抖音"], priceRange: "¥199-1299", status: "active" },
  { brand: "安踏", category: "鞋服-篮球", channels: ["天猫", "抖音", "得物"], priceRange: "¥299-999", status: "active" },
  { brand: "李宁", category: "鞋服-休闲", channels: ["天猫", "京东"], priceRange: "¥199-899", status: "active" },
  { brand: "特步", category: "鞋服-跑步", channels: ["天猫", "京东", "拼多多"], priceRange: "¥159-699", status: "active" },
  { brand: "361°", category: "鞋服-综训", channels: ["天猫", "京东", "抖音", "拼多多"], priceRange: "¥99-599", status: "active" },
];

export default function Rules() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-header">品类/渠道适用规则</h1>
          <p className="page-description">配置品牌在不同品类和渠道的适用规则</p>
        </div>
        <Button><Plus className="h-4 w-4 mr-1" />新增规则</Button>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow><TableHead>品牌</TableHead><TableHead>品类</TableHead><TableHead>适用渠道</TableHead><TableHead>价格区间</TableHead><TableHead>状态</TableHead><TableHead>操作</TableHead></TableRow>
          </TableHeader>
          <TableBody>
            {rules.map((r, i) => (
              <TableRow key={i}>
                <TableCell className="font-medium">{r.brand}</TableCell>
                <TableCell>{r.category}</TableCell>
                <TableCell><div className="flex gap-1 flex-wrap">{r.channels.map(c => <Badge key={c} variant="secondary" className="text-xs">{c}</Badge>)}</div></TableCell>
                <TableCell>{r.priceRange}</TableCell>
                <TableCell><span className="status-badge-success">启用</span></TableCell>
                <TableCell><Button variant="ghost" size="sm"><Edit className="h-4 w-4" /></Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

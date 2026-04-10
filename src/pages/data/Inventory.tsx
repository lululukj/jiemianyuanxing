import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Package, TrendingDown, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

const alerts = [
  { sku: "SKU-AT-001", product: "安踏轻质跑鞋", brand: "安踏", stock: 120, minStock: 500, dailySales: 85, daysLeft: 1.4, suggestion: "紧急补货800件" },
  { sku: "SKU-LN-003", product: "李宁复古板鞋", brand: "李宁", stock: 230, minStock: 400, dailySales: 45, daysLeft: 5.1, suggestion: "建议补货500件" },
  { sku: "SKU-TB-010", product: "特步综训鞋", brand: "特步", stock: 350, minStock: 600, dailySales: 60, daysLeft: 5.8, suggestion: "建议补货600件" },
  { sku: "SKU-361-005", product: "361°跑步鞋", brand: "361°", stock: 1800, minStock: 2000, dailySales: 150, daysLeft: 12, suggestion: "正常补货1000件" },
];

export default function Inventory() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="page-header">智能补货与库存预警</h1><p className="page-description">基于销售数据智能预测库存，及时预警补货</p></div>
        <Button variant="outline"><RefreshCw className="h-4 w-4 mr-1" />刷新预测</Button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <Card className="stat-card"><div className="flex items-center gap-3"><AlertTriangle className="h-5 w-5 text-destructive" /><div><p className="text-2xl font-bold">3</p><p className="text-xs text-muted-foreground">紧急预警</p></div></div></Card>
        <Card className="stat-card"><div className="flex items-center gap-3"><TrendingDown className="h-5 w-5 text-warning" /><div><p className="text-2xl font-bold">12</p><p className="text-xs text-muted-foreground">低库存SKU</p></div></div></Card>
        <Card className="stat-card"><div className="flex items-center gap-3"><Package className="h-5 w-5 text-primary" /><div><p className="text-2xl font-bold">1,234</p><p className="text-xs text-muted-foreground">在库SKU总数</p></div></div></Card>
        <Card className="stat-card"><div className="flex items-center gap-3"><Package className="h-5 w-5 text-success" /><div><p className="text-2xl font-bold">96.5%</p><p className="text-xs text-muted-foreground">库存健康率</p></div></div></Card>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow><TableHead>SKU</TableHead><TableHead>产品名称</TableHead><TableHead>品牌</TableHead><TableHead>当前库存</TableHead><TableHead>安全库存</TableHead><TableHead>日均销量</TableHead><TableHead>可售天数</TableHead><TableHead>补货建议</TableHead></TableRow>
          </TableHeader>
          <TableBody>
            {alerts.map((a) => (
              <TableRow key={a.sku}>
                <TableCell className="font-mono text-sm">{a.sku}</TableCell>
                <TableCell className="font-medium">{a.product}</TableCell>
                <TableCell>{a.brand}</TableCell>
                <TableCell><span className={a.stock < a.minStock ? "text-destructive font-bold" : ""}>{a.stock}</span></TableCell>
                <TableCell>{a.minStock}</TableCell>
                <TableCell>{a.dailySales}</TableCell>
                <TableCell><span className={a.daysLeft < 3 ? "status-badge-danger" : a.daysLeft < 7 ? "status-badge-warning" : "status-badge-success"}>{a.daysLeft}天</span></TableCell>
                <TableCell className="text-sm">{a.suggestion}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

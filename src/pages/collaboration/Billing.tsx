import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { CreditCard, DollarSign, FileText, Download } from "lucide-react";

const settlements = [
  { period: "2024年2月", brand: "安踏", sales: "¥1,850万", commission: "¥185万", deductions: "¥12万", payable: "¥173万", status: "已结算" },
  { period: "2024年2月", brand: "李宁", sales: "¥1,420万", commission: "¥142万", deductions: "¥8万", payable: "¥134万", status: "已结算" },
  { period: "2024年2月", brand: "特步", sales: "¥680万", commission: "¥68万", deductions: "¥5万", payable: "¥63万", status: "待确认" },
  { period: "2024年2月", brand: "361°", sales: "¥520万", commission: "¥52万", deductions: "¥3万", payable: "¥49万", status: "待确认" },
];

export default function Billing() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="page-header">对账与结算</h1><p className="page-description">品牌方佣金结算与对账管理</p></div>
        <Button variant="outline"><Download className="h-4 w-4 mr-1" />导出账单</Button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="stat-card"><div className="flex items-center gap-3"><DollarSign className="h-5 w-5 text-primary" /><div><p className="text-2xl font-bold">¥419万</p><p className="text-xs text-muted-foreground">本月应付总额</p></div></div></Card>
        <Card className="stat-card"><div className="flex items-center gap-3"><CreditCard className="h-5 w-5 text-success" /><div><p className="text-2xl font-bold">¥307万</p><p className="text-xs text-muted-foreground">已结算</p></div></div></Card>
        <Card className="stat-card"><div className="flex items-center gap-3"><FileText className="h-5 w-5 text-warning" /><div><p className="text-2xl font-bold">2</p><p className="text-xs text-muted-foreground">待确认</p></div></div></Card>
      </div>

      <Card>
        <Table>
          <TableHeader><TableRow><TableHead>结算周期</TableHead><TableHead>品牌</TableHead><TableHead>销售额</TableHead><TableHead>佣金</TableHead><TableHead>扣款</TableHead><TableHead>应付</TableHead><TableHead>状态</TableHead><TableHead>操作</TableHead></TableRow></TableHeader>
          <TableBody>
            {settlements.map((s, i) => (
              <TableRow key={i}>
                <TableCell>{s.period}</TableCell>
                <TableCell className="font-medium">{s.brand}</TableCell>
                <TableCell>{s.sales}</TableCell>
                <TableCell>{s.commission}</TableCell>
                <TableCell className="text-destructive">{s.deductions}</TableCell>
                <TableCell className="font-bold">{s.payable}</TableCell>
                <TableCell><span className={s.status === "已结算" ? "status-badge-success" : "status-badge-warning"}>{s.status}</span></TableCell>
                <TableCell><Button variant="ghost" size="sm">详情</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

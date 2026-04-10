import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download } from "lucide-react";

const balances = [
  { code: "1002", name: "银行存款-备付金（鞋服商户）", debit: "¥50,000,000.00", credit: "¥48,500,000.00", balance: "¥1,500,000.00", direction: "借" },
  { code: "2001", name: "应付账款-待清算鞋服商户款", debit: "¥2,000,000.00", credit: "¥8,500,000.00", balance: "¥6,500,000.00", direction: "贷" },
  { code: "2203", name: "预收账款-晋江鞋服经销商", debit: "¥500,000.00", credit: "¥3,200,000.00", balance: "¥2,700,000.00", direction: "贷" },
  { code: "6001", name: "手续费收入-支付服务", debit: "¥0.00", credit: "¥892,340.00", balance: "¥892,340.00", direction: "贷" },
  { code: "6601", name: "渠道成本-银联/网联", debit: "¥456,200.00", credit: "¥0.00", balance: "¥456,200.00", direction: "借" },
];

const BalancePage = () => (
  <AdminLayout>
    <PageHeader title="科目余额表" description="群兴支付中心鞋服产业相关科目余额（演示）">
      <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-1" />导出</Button>
    </PageHeader>
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>科目代码</TableHead>
              <TableHead>科目名称</TableHead>
              <TableHead>借方发生额</TableHead>
              <TableHead>贷方发生额</TableHead>
              <TableHead>余额</TableHead>
              <TableHead>方向</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {balances.map((b) => (
              <TableRow key={b.code}>
                <TableCell className="font-mono text-xs">{b.code}</TableCell>
                <TableCell className="font-medium">{b.name}</TableCell>
                <TableCell>{b.debit}</TableCell>
                <TableCell>{b.credit}</TableCell>
                <TableCell className="font-medium">{b.balance}</TableCell>
                <TableCell>{b.direction}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default BalancePage;

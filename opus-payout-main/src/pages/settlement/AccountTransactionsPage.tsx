import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Download } from "lucide-react";

const flows = [
  { id: "FL001", account: "晋江市恒锐鞋业有限公司-主账户", type: "收入", amount: "+¥12,800.00", balance: "¥1,285,600.00", remark: "商品订单收款 TXN20240401001", time: "2024-04-01 14:32:05" },
  { id: "FL002", account: "晋江市恒锐鞋业有限公司-主账户", type: "支出", amount: "-¥771.00", balance: "¥1,284,829.00", remark: "手续费扣除", time: "2024-04-01 14:32:06" },
  { id: "FL003", account: "晋江佰盛鞋服科技有限公司-主账户", type: "收入", amount: "+¥32,000.50", balance: "¥562,800.00", remark: "货品订单收款 TXN20240401002", time: "2024-04-01 14:28:11" },
  { id: "FL004", account: "平台手续费账户", type: "收入", amount: "+¥771.00", balance: "¥893,111.00", remark: "手续费收入（恒锐等商户）", time: "2024-04-01 14:32:06" },
  { id: "FL005", account: "晋江市凯盛鞋塑有限公司-主账户", type: "冻结", amount: "-¥50,000.00", balance: "¥378,500.00", remark: "仓库租金账单争议暂冻 ORD88832004", time: "2024-04-01 10:00:00" },
];

const AccountTransactionsPage = () => (
  <AdminLayout>
    <PageHeader title="账户流水" description="晋江鞋服商户及平台账户资金流水（与交易订单号关联演示）">
      <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-1" />导出</Button>
    </PageHeader>
    <div className="mb-4">
      <div className="relative w-80">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input placeholder="搜索账户/流水号..." className="pl-8" />
      </div>
    </div>
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>流水号</TableHead>
              <TableHead>账户</TableHead>
              <TableHead>类型</TableHead>
              <TableHead>金额</TableHead>
              <TableHead>余额</TableHead>
              <TableHead>备注</TableHead>
              <TableHead>时间</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {flows.map((f) => (
              <TableRow key={f.id}>
                <TableCell className="font-mono text-xs">{f.id}</TableCell>
                <TableCell>{f.account}</TableCell>
                <TableCell><Badge variant={f.type === "收入" ? "default" : f.type === "冻结" ? "destructive" : "secondary"}>{f.type}</Badge></TableCell>
                <TableCell className={`font-medium ${f.type === "收入" ? "text-green-600" : "text-red-500"}`}>{f.amount}</TableCell>
                <TableCell>{f.balance}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{f.remark}</TableCell>
                <TableCell className="text-xs text-muted-foreground">{f.time}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default AccountTransactionsPage;

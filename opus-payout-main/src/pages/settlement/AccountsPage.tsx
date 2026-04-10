import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus } from "lucide-react";

const accounts = [
  { id: "ACC001", name: "晋江市恒锐鞋业有限公司-主账户", type: "商户账户", balance: "¥1,285,600.00", frozen: "¥0.00", status: "正常", created: "2023-06-01" },
  { id: "ACC002", name: "晋江佰盛鞋服科技有限公司-经销保证金", type: "保证金账户", balance: "¥562,800.00", frozen: "¥120,000.00", status: "正常", created: "2023-07-15" },
  { id: "ACC003", name: "平台手续费账户", type: "平台账户", balance: "¥892,340.00", frozen: "¥0.00", status: "正常", created: "2023-01-01" },
  { id: "ACC004", name: "平台清算备付金", type: "平台账户", balance: "¥5,000,000.00", frozen: "¥0.00", status: "正常", created: "2023-01-01" },
  { id: "ACC005", name: "福建晋江荣发体育用品有限公司-跨境物流专户", type: "商户账户", balance: "¥892,000.00", frozen: "¥50,000.00", status: "正常", created: "2023-08-20" },
];

const AccountsPage = () => (
  <AdminLayout>
    <PageHeader title="账户管理" description="晋江鞋服产业商户账户与平台备付金/手续费账户">
      <Button size="sm"><Plus className="h-4 w-4 mr-1" />新增账户</Button>
    </PageHeader>
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>账户编号</TableHead>
              <TableHead>账户名称</TableHead>
              <TableHead>类型</TableHead>
              <TableHead>可用余额</TableHead>
              <TableHead>冻结金额</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>创建日期</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {accounts.map((a) => (
              <TableRow key={a.id}>
                <TableCell className="font-mono text-xs">{a.id}</TableCell>
                <TableCell className="font-medium">{a.name}</TableCell>
                <TableCell><Badge variant="secondary">{a.type}</Badge></TableCell>
                <TableCell className="font-medium">{a.balance}</TableCell>
                <TableCell className="text-muted-foreground">{a.frozen}</TableCell>
                <TableCell><Badge variant={a.status === "正常" ? "default" : "destructive"}>{a.status}</Badge></TableCell>
                <TableCell className="text-xs text-muted-foreground">{a.created}</TableCell>
                <TableCell><Button variant="ghost" size="sm">详情</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default AccountsPage;

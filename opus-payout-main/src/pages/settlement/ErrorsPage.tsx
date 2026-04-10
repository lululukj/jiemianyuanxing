import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const errors = [
  { id: "ERR001", type: "长款", channel: "支付宝", merchant: "晋江佰盛鞋服科技有限公司", orderId: "ORD88832002", amount: "¥500.00", description: "渠道有记录，平台无记录（面料批采退款尾差）", status: "待处理", date: "2024-04-01" },
  { id: "ERR002", type: "短款", channel: "微信支付", merchant: "晋江市恒锐鞋业有限公司", orderId: "ORD88832001", amount: "¥1,200.00", description: "平台有记录，渠道无记录", status: "处理中", date: "2024-04-01" },
  { id: "ERR003", type: "金额不一致", channel: "银联", merchant: "福建晋江荣发体育用品有限公司", orderId: "ORD88832003", amount: "差额¥0.01", description: "平台¥100.00 渠道¥99.99（干线运费试算）", status: "已处理", date: "2024-03-31" },
];

const ErrorsPage = () => (
  <AdminLayout>
    <PageHeader title="差错处理" description="处理晋江鞋服商户对账差异与异常交易" />
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>差错编号</TableHead>
              <TableHead>类型</TableHead>
              <TableHead>渠道</TableHead>
              <TableHead>商户</TableHead>
              <TableHead>关联订单</TableHead>
              <TableHead>金额</TableHead>
              <TableHead>描述</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>日期</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {errors.map((e) => (
              <TableRow key={e.id}>
                <TableCell className="font-mono text-xs">{e.id}</TableCell>
                <TableCell><Badge variant="secondary">{e.type}</Badge></TableCell>
                <TableCell>{e.channel}</TableCell>
                <TableCell className="text-sm max-w-[200px]">{e.merchant}</TableCell>
                <TableCell className="font-mono text-xs">{e.orderId}</TableCell>
                <TableCell className="font-medium">{e.amount}</TableCell>
                <TableCell className="text-sm text-muted-foreground max-w-[200px]">{e.description}</TableCell>
                <TableCell><Badge variant={e.status === "已处理" ? "default" : e.status === "处理中" ? "secondary" : "destructive"}>{e.status}</Badge></TableCell>
                <TableCell className="text-xs text-muted-foreground">{e.date}</TableCell>
                <TableCell><Button variant="ghost" size="sm">处理</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default ErrorsPage;

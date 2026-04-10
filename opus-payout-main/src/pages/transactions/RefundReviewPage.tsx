import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const pendingRefunds = [
  { id: "RFD20240401003", orderId: "ORD88832008", merchant: "福建晋江新联鞋服有限公司", amount: "¥5,600.00", reason: "跨境物流取消/运单撤销（物流订单）", applyTime: "2024-04-01 16:00:00" },
  { id: "RFD20240401006", orderId: "ORD88832003", merchant: "福建晋江荣发体育用品有限公司", amount: "¥3,200.00", reason: "干线运费重复支付（物流订单）", applyTime: "2024-04-02 09:15:00" },
  { id: "RFD20240401007", orderId: "ORD88832007", merchant: "晋江百利鞋服供应链有限公司", amount: "¥780.00", reason: "鞋底批采规格不符（货品订单）", applyTime: "2024-04-02 10:30:00" },
];

const RefundReviewPage = () => (
  <AdminLayout>
    <PageHeader title="退款审核" description="审核待处理的退款申请" />
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>退款单号</TableHead>
              <TableHead>关联订单</TableHead>
              <TableHead>商户</TableHead>
              <TableHead>退款金额</TableHead>
              <TableHead>退款原因</TableHead>
              <TableHead>申请时间</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pendingRefunds.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-mono text-xs">{r.id}</TableCell>
                <TableCell className="font-mono text-xs">{r.orderId}</TableCell>
                <TableCell>{r.merchant}</TableCell>
                <TableCell className="font-medium">{r.amount}</TableCell>
                <TableCell>{r.reason}</TableCell>
                <TableCell className="text-xs text-muted-foreground">{r.applyTime}</TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button size="sm" variant="default">通过</Button>
                    <Button size="sm" variant="destructive">拒绝</Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default RefundReviewPage;

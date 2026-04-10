import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download } from "lucide-react";

const refunds = [
  { id: "RFD20240401001", orderId: "ORD88832001", merchant: "晋江市恒锐鞋业有限公司", amount: "¥2,800.00", reason: "跑鞋开胶/断底（商品订单）", status: "已退款", applyTime: "2024-04-01 15:00:00", completeTime: "2024-04-01 16:30:00" },
  { id: "RFD20240401002", orderId: "ORD88832005", merchant: "晋江腾达鞋服科技有限公司", amount: "¥1,200.00", reason: "代理商终止合作退还管理费（代理管理账单）", status: "退款中", applyTime: "2024-04-01 15:20:00", completeTime: "-" },
  { id: "RFD20240401003", orderId: "ORD88832008", merchant: "福建晋江新联鞋服有限公司", amount: "¥5,600.00", reason: "跨境物流取消/运单撤销（物流订单）", status: "待审核", applyTime: "2024-04-01 16:00:00", completeTime: "-" },
  { id: "RFD20240401004", orderId: "ORD88832002", merchant: "晋江佰盛鞋服科技有限公司", amount: "¥88.00", reason: "面料延迟到货（货品订单）", status: "已退款", applyTime: "2024-04-01 13:10:00", completeTime: "2024-04-01 13:45:00" },
  { id: "RFD20240401005", orderId: "ORD88832006", merchant: "福建省晋江宏达鞋业有限公司", amount: "¥156.00", reason: "缺码少发（商品订单）", status: "已拒绝", applyTime: "2024-04-01 12:00:00", completeTime: "2024-04-01 14:00:00" },
];

const RefundsPage = () => (
  <AdminLayout>
    <PageHeader title="退款订单列表" description="管理退款申请，查看退款状态">
      <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-1" />导出</Button>
    </PageHeader>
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
              <TableHead>状态</TableHead>
              <TableHead>申请时间</TableHead>
              <TableHead>完成时间</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {refunds.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-mono text-xs">{r.id}</TableCell>
                <TableCell className="font-mono text-xs">{r.orderId}</TableCell>
                <TableCell>{r.merchant}</TableCell>
                <TableCell className="font-medium">{r.amount}</TableCell>
                <TableCell>{r.reason}</TableCell>
                <TableCell>
                  <Badge variant={r.status === "已退款" ? "default" : r.status === "已拒绝" ? "destructive" : "secondary"}>{r.status}</Badge>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">{r.applyTime}</TableCell>
                <TableCell className="text-xs text-muted-foreground">{r.completeTime}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default RefundsPage;

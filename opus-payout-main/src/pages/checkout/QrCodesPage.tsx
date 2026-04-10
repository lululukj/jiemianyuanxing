import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus } from "lucide-react";

const qrCodes = [
  { id: "QR001", name: "门店收款码-总店", merchant: "星巴克咖啡", channels: "微信/支付宝/银联", amount: "不限额", status: "启用", created: "2024-01-15" },
  { id: "QR002", name: "门店收款码-分店A", merchant: "星巴克咖啡", channels: "微信/支付宝", amount: "¥5,000/笔", status: "启用", created: "2024-02-01" },
  { id: "QR003", name: "活动收款码", merchant: "美团外卖", channels: "微信", amount: "¥1,000/笔", status: "停用", created: "2024-03-10" },
  { id: "QR004", name: "线上收款码", merchant: "京东商城", channels: "支付宝/银联", amount: "不限额", status: "启用", created: "2024-03-20" },
];

const QrCodesPage = () => (
  <AdminLayout>
    <PageHeader title="聚合码管理" description="管理聚合支付二维码">
      <Button size="sm"><Plus className="h-4 w-4 mr-1" />新增聚合码</Button>
    </PageHeader>
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>编号</TableHead>
              <TableHead>名称</TableHead>
              <TableHead>商户</TableHead>
              <TableHead>支持渠道</TableHead>
              <TableHead>限额</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>创建时间</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {qrCodes.map((qr) => (
              <TableRow key={qr.id}>
                <TableCell className="font-mono text-xs">{qr.id}</TableCell>
                <TableCell className="font-medium">{qr.name}</TableCell>
                <TableCell>{qr.merchant}</TableCell>
                <TableCell className="text-xs">{qr.channels}</TableCell>
                <TableCell>{qr.amount}</TableCell>
                <TableCell><Badge variant={qr.status === "启用" ? "default" : "secondary"}>{qr.status}</Badge></TableCell>
                <TableCell className="text-xs text-muted-foreground">{qr.created}</TableCell>
                <TableCell><Button variant="ghost" size="sm">编辑</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default QrCodesPage;

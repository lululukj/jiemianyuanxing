import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus } from "lucide-react";

const otherChannels = [
  { id: "OC001", name: "Apple Pay", type: "NFC支付", status: "已接入", merchant: 12, rate: "0.5%", updated: "2024-03-15" },
  { id: "OC002", name: "Samsung Pay", type: "NFC支付", status: "已接入", merchant: 5, rate: "0.5%", updated: "2024-02-20" },
  { id: "OC003", name: "数字人民币", type: "DCEP", status: "测试中", merchant: 3, rate: "0%", updated: "2024-04-01" },
  { id: "OC004", name: "PayPal", type: "跨境支付", status: "已接入", merchant: 8, rate: "2.9%", updated: "2024-01-10" },
  { id: "OC005", name: "Stripe", type: "跨境支付", status: "对接中", merchant: 0, rate: "2.5%", updated: "2024-03-30" },
];

const OtherChannelsPage = () => (
  <AdminLayout>
    <PageHeader title="其他渠道管理" description="管理其他支付渠道接入">
      <Button size="sm"><Plus className="h-4 w-4 mr-1" />新增渠道</Button>
    </PageHeader>
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>编号</TableHead>
              <TableHead>渠道名称</TableHead>
              <TableHead>类型</TableHead>
              <TableHead>接入商户数</TableHead>
              <TableHead>费率</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>更新时间</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {otherChannels.map((ch) => (
              <TableRow key={ch.id}>
                <TableCell className="font-mono text-xs">{ch.id}</TableCell>
                <TableCell className="font-medium">{ch.name}</TableCell>
                <TableCell><Badge variant="secondary">{ch.type}</Badge></TableCell>
                <TableCell>{ch.merchant}</TableCell>
                <TableCell>{ch.rate}</TableCell>
                <TableCell><Badge variant={ch.status === "已接入" ? "default" : ch.status === "对接中" ? "secondary" : "outline"}>{ch.status}</Badge></TableCell>
                <TableCell className="text-xs text-muted-foreground">{ch.updated}</TableCell>
                <TableCell><Button variant="ghost" size="sm">配置</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default OtherChannelsPage;

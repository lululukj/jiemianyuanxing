import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Download } from "lucide-react";

const logs = [
  { id: "LOG001", channel: "微信支付", api: "/v3/pay/transactions", method: "POST", status: 200, duration: "120ms", time: "2024-04-01 14:32:05" },
  { id: "LOG002", channel: "支付宝", api: "/gateway.do?method=alipay.trade.create", method: "POST", status: 200, duration: "85ms", time: "2024-04-01 14:28:11" },
  { id: "LOG003", channel: "银联", api: "/gateway/api/backTransReq", method: "POST", status: 500, duration: "3200ms", time: "2024-04-01 14:25:33" },
  { id: "LOG004", channel: "微信支付", api: "/v3/pay/transactions", method: "POST", status: 200, duration: "95ms", time: "2024-04-01 14:20:18" },
  { id: "LOG005", channel: "支付宝", api: "/gateway.do?method=alipay.trade.query", method: "GET", status: 200, duration: "65ms", time: "2024-04-01 14:15:42" },
  { id: "LOG006", channel: "微信支付", api: "/v3/refund/domestic/refunds", method: "POST", status: 400, duration: "150ms", time: "2024-04-01 14:10:05" },
];

const ChannelLogsPage = () => (
  <AdminLayout>
    <PageHeader title="渠道接口日志" description="查看渠道API调用日志">
      <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-1" />导出</Button>
    </PageHeader>
    <div className="mb-4">
      <div className="relative w-80">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input placeholder="搜索API路径/渠道..." className="pl-8" />
      </div>
    </div>
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>日志ID</TableHead>
              <TableHead>渠道</TableHead>
              <TableHead>接口</TableHead>
              <TableHead>方法</TableHead>
              <TableHead>状态码</TableHead>
              <TableHead>耗时</TableHead>
              <TableHead>时间</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {logs.map((l) => (
              <TableRow key={l.id}>
                <TableCell className="font-mono text-xs">{l.id}</TableCell>
                <TableCell>{l.channel}</TableCell>
                <TableCell className="font-mono text-xs max-w-[200px] truncate">{l.api}</TableCell>
                <TableCell><Badge variant="outline">{l.method}</Badge></TableCell>
                <TableCell><Badge variant={l.status === 200 ? "default" : "destructive"}>{l.status}</Badge></TableCell>
                <TableCell className="text-xs">{l.duration}</TableCell>
                <TableCell className="text-xs text-muted-foreground">{l.time}</TableCell>
                <TableCell><Button variant="ghost" size="sm">详情</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default ChannelLogsPage;

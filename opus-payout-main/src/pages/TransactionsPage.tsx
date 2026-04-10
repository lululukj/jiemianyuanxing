import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeftRight, DollarSign, Clock, XCircle, Search, Download } from "lucide-react";

const transactions = [
  { id: "TXN20240401001", orderId: "ORD88832001", merchant: "星巴克咖啡", amount: "¥12,800.00", channel: "微信支付", status: "成功", time: "2024-04-01 14:32:05" },
  { id: "TXN20240401002", orderId: "ORD88832002", merchant: "美团外卖", amount: "¥3,200.50", channel: "支付宝", status: "成功", time: "2024-04-01 14:28:11" },
  { id: "TXN20240401003", orderId: "ORD88832003", merchant: "京东商城", amount: "¥45,600.00", channel: "银联", status: "处理中", time: "2024-04-01 14:25:33" },
  { id: "TXN20240401004", orderId: "ORD88832004", merchant: "滴滴出行", amount: "¥890.00", channel: "微信支付", status: "失败", time: "2024-04-01 14:20:18" },
  { id: "TXN20240401005", orderId: "ORD88832005", merchant: "拼多多", amount: "¥6,750.00", channel: "支付宝", status: "成功", time: "2024-04-01 14:15:42" },
  { id: "TXN20240401006", orderId: "ORD88832006", merchant: "饿了么", amount: "¥156.00", channel: "微信支付", status: "成功", time: "2024-04-01 14:10:05" },
  { id: "TXN20240401007", orderId: "ORD88832007", merchant: "网易严选", amount: "¥2,340.00", channel: "银联", status: "退款中", time: "2024-04-01 14:05:22" },
  { id: "TXN20240401008", orderId: "ORD88832008", merchant: "携程旅行", amount: "¥18,900.00", channel: "支付宝", status: "成功", time: "2024-04-01 14:00:11" },
];

const TransactionsPage = () => {
  return (
    <AdminLayout>
      <PageHeader title="交易管理" description="查看和管理所有支付交易">
        <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-1" />导出</Button>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <StatCard title="今日交易额" value="¥2,458万" icon={DollarSign} />
        <StatCard title="交易笔数" value="186,432" icon={ArrowLeftRight} />
        <StatCard title="处理中" value="1,247" icon={Clock} />
        <StatCard title="失败交易" value="89" icon={XCircle} />
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">交易列表</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="搜索交易号/订单号..." className="pl-8 w-64" />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>交易号</TableHead>
                <TableHead>订单号</TableHead>
                <TableHead>商户</TableHead>
                <TableHead>金额</TableHead>
                <TableHead>渠道</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>时间</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((tx) => (
                <TableRow key={tx.id}>
                  <TableCell className="font-mono text-xs">{tx.id}</TableCell>
                  <TableCell className="font-mono text-xs">{tx.orderId}</TableCell>
                  <TableCell>{tx.merchant}</TableCell>
                  <TableCell className="font-medium">{tx.amount}</TableCell>
                  <TableCell>{tx.channel}</TableCell>
                  <TableCell>
                    <Badge variant={tx.status === "成功" ? "default" : tx.status === "失败" ? "destructive" : "secondary"}>
                      {tx.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">{tx.time}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </AdminLayout>
  );
};

export default TransactionsPage;

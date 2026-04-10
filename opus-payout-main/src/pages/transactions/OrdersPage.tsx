import { useState } from "react";
import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { DollarSign, ArrowLeftRight, Clock, Search, Download } from "lucide-react";

type Order = {
  id: string;
  orderId: string;
  merchant: string;
  amount: string;
  channel: string;
  status: "已支付" | "未支付";
  type: "商品订单" | "货品订单" | "物流订单" | "仓库展铺租金账单" | "代理管理账单";
  time: string;
  payTime?: string;
  requestLog?: string;
  responseLog?: string;
  paymentChain?: string[];
};

const orders: Order[] = [
  {
    id: "TXN20240401001",
    orderId: "ORD88832001",
    merchant: "晋江市恒锐鞋业有限公司",
    amount: "¥12,800.00",
    channel: "微信支付",
    status: "已支付",
    type: "商品订单",
    time: "2024-04-01 14:32:05",
    payTime: "2024-04-01 14:32:08",
    requestLog:
      '{"mchId":"HRZY001","amount":1280000,"currency":"CNY","bizType":"商品订单","orderTitle":"春季网面运动鞋零售"}',
    responseLog: '{"code":"SUCCESS","transactionId":"WX20240401001","prepayId":"wx..."}',
    paymentChain: ["用户发起支付", "收银台选择微信支付", "创建预支付订单", "微信下单", "支付成功"],
  },
  {
    id: "TXN20240401002",
    orderId: "ORD88832002",
    merchant: "晋江佰盛鞋服科技有限公司",
    amount: "¥32,000.50",
    channel: "支付宝",
    status: "已支付",
    type: "货品订单",
    time: "2024-04-01 14:28:11",
    payTime: "2024-04-01 14:28:15",
    requestLog: '{"mchId":"BSSK001","amount":3200050,"bizType":"货品订单","orderTitle":"鞋底与面料批采"}',
    responseLog: '{"code":"SUCCESS"}',
    paymentChain: ["用户发起支付", "支付宝下单", "支付成功"],
  },
  {
    id: "TXN20240401003",
    orderId: "ORD88832003",
    merchant: "福建晋江荣发体育用品有限公司",
    amount: "¥45,600.00",
    channel: "银联",
    status: "未支付",
    type: "物流订单",
    time: "2024-04-01 14:25:33",
    requestLog: '{"mchId":"RFTY001","amount":4560000,"bizType":"物流订单","orderTitle":"泉州—华东干线运输费"}',
    responseLog: '{"code":"PENDING"}',
    paymentChain: ["用户发起支付", "银联下单", "等待支付"],
  },
  {
    id: "TXN20240401004",
    orderId: "ORD88832004",
    merchant: "晋江市凯盛鞋塑有限公司",
    amount: "¥28,900.00",
    channel: "微信支付",
    status: "未支付",
    type: "仓库展铺租金账单",
    time: "2024-04-01 14:20:18",
  },
  {
    id: "TXN20240401005",
    orderId: "ORD88832005",
    merchant: "晋江腾达鞋服科技有限公司",
    amount: "¥6,750.00",
    channel: "支付宝",
    status: "已支付",
    type: "代理管理账单",
    time: "2024-04-01 14:15:42",
    payTime: "2024-04-01 14:15:50",
    requestLog: '{"mchId":"TDXF001","amount":675000,"bizType":"代理管理账单","orderTitle":"华东区经销代理管理费"}',
    responseLog: '{"code":"SUCCESS"}',
    paymentChain: ["用户发起支付", "支付宝下单", "支付成功"],
  },
  {
    id: "TXN20240401006",
    orderId: "ORD88832006",
    merchant: "福建省晋江宏达鞋业有限公司",
    amount: "¥156.00",
    channel: "微信支付",
    status: "已支付",
    type: "商品订单",
    time: "2024-04-01 14:10:05",
    payTime: "2024-04-01 14:10:09",
    requestLog: '{"mchId":"HDXY001","amount":15600,"bizType":"商品订单","orderTitle":"单双鞋零售"}',
    responseLog: '{"code":"SUCCESS"}',
    paymentChain: ["用户发起支付", "微信支付下单", "支付成功"],
  },
  {
    id: "TXN20240401007",
    orderId: "ORD88832007",
    merchant: "晋江百利鞋服供应链有限公司",
    amount: "¥23,400.00",
    channel: "银联",
    status: "未支付",
    type: "货品订单",
    time: "2024-04-01 14:05:22",
  },
  {
    id: "TXN20240401008",
    orderId: "ORD88832008",
    merchant: "福建晋江新联鞋服有限公司",
    amount: "¥18,900.00",
    channel: "支付宝",
    status: "已支付",
    type: "物流订单",
    time: "2024-04-01 14:00:11",
    payTime: "2024-04-01 14:00:18",
    requestLog: '{"mchId":"XLXF001","amount":1890000,"bizType":"物流订单","orderTitle":"跨境海运柜运段"}',
    responseLog: '{"code":"SUCCESS"}',
    paymentChain: ["用户发起支付", "支付宝下单", "支付成功"],
  },
];

const OrdersPage = () => {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const filterOrders = (status: "已支付" | "未支付") => {
    let filtered = orders.filter((o) => o.status === status);
    if (typeFilter !== "all") filtered = filtered.filter((o) => o.type === typeFilter);
    return filtered;
  };

  return (
    <AdminLayout>
      <PageHeader title="交易订单管理" description="查看和管理所有支付交易订单">
        <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-1" />导出</Button>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <StatCard title="总交易额" value="¥2,458万" icon={DollarSign} />
        <StatCard title="交易笔数" value="186,432" icon={ArrowLeftRight} />
        <StatCard title="待支付" value="1,247" icon={Clock} />
      </div>

      <div className="flex items-center gap-3 mb-4">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="搜索交易号/订单号..." className="pl-8 w-64" />
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-44">
            <SelectValue placeholder="订单类型" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部类型</SelectItem>
            <SelectItem value="商品订单">商品订单</SelectItem>
            <SelectItem value="货品订单">货品订单</SelectItem>
            <SelectItem value="物流订单">物流订单</SelectItem>
            <SelectItem value="仓库展铺租金账单">仓库展铺租金账单</SelectItem>
            <SelectItem value="代理管理账单">代理管理账单</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="paid">
        <TabsList>
          <TabsTrigger value="paid">已支付</TabsTrigger>
          <TabsTrigger value="unpaid">未支付</TabsTrigger>
        </TabsList>
        {(["paid", "unpaid"] as const).map((tab) => (
          <TabsContent key={tab} value={tab}>
            <Card>
              <CardContent className="pt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>交易号</TableHead>
                      <TableHead>订单号</TableHead>
                      <TableHead>商户</TableHead>
                      <TableHead>金额</TableHead>
                      <TableHead>类型</TableHead>
                      <TableHead>渠道</TableHead>
                      <TableHead>时间</TableHead>
                      <TableHead>操作</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filterOrders(tab === "paid" ? "已支付" : "未支付").map((tx) => (
                      <TableRow key={tx.id} className="cursor-pointer hover:bg-muted/50" onClick={() => setSelectedOrder(tx)}>
                        <TableCell className="font-mono text-xs">{tx.id}</TableCell>
                        <TableCell className="font-mono text-xs">{tx.orderId}</TableCell>
                        <TableCell>{tx.merchant}</TableCell>
                        <TableCell className="font-medium">{tx.amount}</TableCell>
                        <TableCell><Badge variant="secondary">{tx.type}</Badge></TableCell>
                        <TableCell>{tx.channel}</TableCell>
                        <TableCell className="text-muted-foreground text-xs">{tx.time}</TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setSelectedOrder(tx); }}>详情</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>

      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>订单详情 - {selectedOrder?.id}</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="text-muted-foreground">交易号：</span>{selectedOrder.id}</div>
                <div><span className="text-muted-foreground">订单号：</span>{selectedOrder.orderId}</div>
                <div><span className="text-muted-foreground">商户：</span>{selectedOrder.merchant}</div>
                <div><span className="text-muted-foreground">金额：</span>{selectedOrder.amount}</div>
                <div><span className="text-muted-foreground">渠道：</span>{selectedOrder.channel}</div>
                <div><span className="text-muted-foreground">状态：</span><Badge variant={selectedOrder.status === "已支付" ? "default" : "secondary"}>{selectedOrder.status}</Badge></div>
                <div><span className="text-muted-foreground">类型：</span>{selectedOrder.type}</div>
                <div><span className="text-muted-foreground">创建时间：</span>{selectedOrder.time}</div>
                {selectedOrder.payTime && <div><span className="text-muted-foreground">支付时间：</span>{selectedOrder.payTime}</div>}
              </div>

              {selectedOrder.paymentChain && (
                <>
                  <Separator />
                  <div>
                    <h4 className="font-medium mb-3">支付链路</h4>
                    <div className="flex flex-wrap gap-2 items-center">
                      {selectedOrder.paymentChain.map((step, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">{step}</Badge>
                          {i < selectedOrder.paymentChain!.length - 1 && <span className="text-muted-foreground">→</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {selectedOrder.requestLog && (
                <>
                  <Separator />
                  <div>
                    <h4 className="font-medium mb-2">请求日志</h4>
                    <pre className="bg-muted p-3 rounded-md text-xs overflow-x-auto">{JSON.stringify(JSON.parse(selectedOrder.requestLog), null, 2)}</pre>
                  </div>
                </>
              )}

              {selectedOrder.responseLog && (
                <div>
                  <h4 className="font-medium mb-2">响应日志</h4>
                  <pre className="bg-muted p-3 rounded-md text-xs overflow-x-auto">{JSON.stringify(JSON.parse(selectedOrder.responseLog), null, 2)}</pre>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
};

export default OrdersPage;

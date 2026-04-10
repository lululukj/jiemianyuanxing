import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BookOpen, CheckCircle, Clock, AlertTriangle, Download } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const settlements = [
  { id: "STL20240401001", merchant: "星巴克咖啡", amount: "¥128,500.00", fee: "¥771.00", net: "¥127,729.00", status: "已结算", date: "2024-04-01" },
  { id: "STL20240401002", merchant: "美团外卖", amount: "¥356,200.00", fee: "¥1,959.10", net: "¥354,240.90", status: "已结算", date: "2024-04-01" },
  { id: "STL20240401003", merchant: "京东商城", amount: "¥892,000.00", fee: "¥4,460.00", net: "¥887,540.00", status: "待结算", date: "2024-04-01" },
  { id: "STL20240401004", merchant: "拼多多", amount: "¥445,600.00", fee: "¥2,450.80", net: "¥443,149.20", status: "结算中", date: "2024-04-01" },
];

const reconciliations = [
  { date: "2024-04-01", channel: "微信支付", platformCount: 45230, channelCount: 45230, diff: 0, status: "已对账" },
  { date: "2024-04-01", channel: "支付宝", platformCount: 32100, channelCount: 32098, diff: 2, status: "差异待处理" },
  { date: "2024-03-31", channel: "银联", platformCount: 12800, channelCount: 12800, diff: 0, status: "已对账" },
];

const SettlementPage = () => (
  <AdminLayout>
    <PageHeader title="账务与清结算" description="管理清算、结算和对账">
      <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-1" />导出报表</Button>
    </PageHeader>

    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <StatCard title="今日结算额" value="¥1,812万" icon={BookOpen} />
      <StatCard title="已结算" value="324笔" icon={CheckCircle} />
      <StatCard title="待结算" value="56笔" icon={Clock} />
      <StatCard title="对账差异" value="2笔" icon={AlertTriangle} />
    </div>

    <Tabs defaultValue="settlement">
      <TabsList>
        <TabsTrigger value="settlement">结算管理</TabsTrigger>
        <TabsTrigger value="reconciliation">对账管理</TabsTrigger>
      </TabsList>
      <TabsContent value="settlement">
        <Card>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>结算单号</TableHead>
                  <TableHead>商户</TableHead>
                  <TableHead>交易金额</TableHead>
                  <TableHead>手续费</TableHead>
                  <TableHead>结算金额</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>日期</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {settlements.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="font-mono text-xs">{s.id}</TableCell>
                    <TableCell>{s.merchant}</TableCell>
                    <TableCell>{s.amount}</TableCell>
                    <TableCell className="text-muted-foreground">{s.fee}</TableCell>
                    <TableCell className="font-medium">{s.net}</TableCell>
                    <TableCell>
                      <Badge variant={s.status === "已结算" ? "default" : "secondary"}>{s.status}</Badge>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{s.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="reconciliation">
        <Card>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>日期</TableHead>
                  <TableHead>渠道</TableHead>
                  <TableHead>平台笔数</TableHead>
                  <TableHead>渠道笔数</TableHead>
                  <TableHead>差异</TableHead>
                  <TableHead>状态</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reconciliations.map((r, i) => (
                  <TableRow key={i}>
                    <TableCell className="text-xs">{r.date}</TableCell>
                    <TableCell>{r.channel}</TableCell>
                    <TableCell>{r.platformCount.toLocaleString()}</TableCell>
                    <TableCell>{r.channelCount.toLocaleString()}</TableCell>
                    <TableCell className={r.diff > 0 ? "text-destructive font-medium" : ""}>{r.diff}</TableCell>
                    <TableCell>
                      <Badge variant={r.status === "已对账" ? "default" : "destructive"}>{r.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  </AdminLayout>
);

export default SettlementPage;

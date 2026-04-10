import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BookOpen, CheckCircle, Clock, Download } from "lucide-react";

const settlements = [
  { id: "STL20240401001", merchant: "晋江市恒锐鞋业有限公司", amount: "¥128,500.00", fee: "¥771.00", net: "¥127,729.00", status: "已结算", date: "2024-04-01" },
  { id: "STL20240401002", merchant: "晋江佰盛鞋服科技有限公司", amount: "¥356,200.00", fee: "¥1,959.10", net: "¥354,240.90", status: "已结算", date: "2024-04-01" },
  { id: "STL20240401003", merchant: "福建晋江荣发体育用品有限公司", amount: "¥892,000.00", fee: "¥4,460.00", net: "¥887,540.00", status: "待结算", date: "2024-04-01" },
  { id: "STL20240401004", merchant: "晋江腾达鞋服科技有限公司", amount: "¥445,600.00", fee: "¥2,450.80", net: "¥443,149.20", status: "结算中", date: "2024-04-01" },
];

const SettlePage = () => (
  <AdminLayout>
    <PageHeader title="结算管理" description="晋江鞋服产业商户结算批次与出款（与交易、账户数据联动演示）">
      <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-1" />导出</Button>
    </PageHeader>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <StatCard title="今日结算额" value="¥1,812万" icon={BookOpen} />
      <StatCard title="已结算" value="324笔" icon={CheckCircle} />
      <StatCard title="待结算" value="56笔" icon={Clock} />
    </div>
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
                <TableCell><Badge variant={s.status === "已结算" ? "default" : "secondary"}>{s.status}</Badge></TableCell>
                <TableCell className="text-xs text-muted-foreground">{s.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default SettlePage;

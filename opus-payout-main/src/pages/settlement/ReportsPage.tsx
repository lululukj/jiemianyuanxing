import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Download } from "lucide-react";

const reports = [
  { id: "RPT001", name: "晋江鞋服商户日交易汇总", period: "2024-04-01", type: "日报", status: "已生成", size: "2.3MB" },
  { id: "RPT002", name: "鞋服产业月度结算与出款", period: "2024-03", type: "月报", status: "已生成", size: "15.8MB" },
  { id: "RPT003", name: "渠道费率分析（微信/支付宝/银联）", period: "2024-Q1", type: "季报", status: "已生成", size: "8.5MB" },
  { id: "RPT004", name: "恒锐/佰盛等核心商户分润", period: "2024-04-01", type: "日报", status: "生成中", size: "-" },
  { id: "RPT005", name: "鞋服商户对账差异月报", period: "2024-03", type: "月报", status: "已生成", size: "1.2MB" },
];

const ReportsPage = () => (
  <AdminLayout>
    <PageHeader title="核算报表" description="晋江鞋服产业相关核算报表的生成与下载">
      <Button size="sm">生成报表</Button>
    </PageHeader>
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>报表编号</TableHead>
              <TableHead>报表名称</TableHead>
              <TableHead>报表周期</TableHead>
              <TableHead>类型</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>大小</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reports.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-mono text-xs">{r.id}</TableCell>
                <TableCell className="font-medium">{r.name}</TableCell>
                <TableCell>{r.period}</TableCell>
                <TableCell><Badge variant="secondary">{r.type}</Badge></TableCell>
                <TableCell><Badge variant={r.status === "已生成" ? "default" : "secondary"}>{r.status}</Badge></TableCell>
                <TableCell className="text-xs text-muted-foreground">{r.size}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm" disabled={r.status !== "已生成"}><Download className="h-4 w-4 mr-1" />下载</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default ReportsPage;

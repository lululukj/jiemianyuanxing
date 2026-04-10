import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const reports = [
  { id: "RPT2024-Q1-01", name: "支付机构业务数据报送", authority: "人民银行", period: "2024-Q1", deadline: "2024-04-15", status: "待提交" },
  { id: "RPT2024-03-01", name: "特约商户信息报告", authority: "清算协会", period: "2024-03", deadline: "2024-04-10", status: "校验中" },
  { id: "RPT2024-02-02", name: "反洗钱可疑交易报告", authority: "反洗钱监测中心", period: "2024-02", deadline: "2024-03-05", status: "已报送" },
];

const RegulatoryReportingPage = () => (
  <AdminLayout>
    <PageHeader
      title="监管上报"
      description="面向监管机构的各类报表、数据包生成、校验与报送记录"
    >
      <Button size="sm">新建报送任务</Button>
    </PageHeader>
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6">
          <h3 className="font-medium mb-4">报送任务</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>任务编号</TableHead>
                <TableHead>报表名称</TableHead>
                <TableHead>监管机构</TableHead>
                <TableHead>数据周期</TableHead>
                <TableHead>截止日</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-mono text-xs">{r.id}</TableCell>
                  <TableCell className="font-medium">{r.name}</TableCell>
                  <TableCell>{r.authority}</TableCell>
                  <TableCell>{r.period}</TableCell>
                  <TableCell className="text-xs">{r.deadline}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        r.status === "已报送" ? "default" : r.status === "校验中" ? "secondary" : "outline"
                      }
                    >
                      {r.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      详情
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  </AdminLayout>
);

export default RegulatoryReportingPage;

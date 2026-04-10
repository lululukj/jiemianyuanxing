import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const cases = [
  { id: "AML2024-0412", customer: "商户 MCH009200", scenario: "频繁大额分拆", amount: "¥2,380,000", risk: "高", stage: "可疑分析" },
  { id: "AML2024-0411", customer: "个人用户 U7721", scenario: "跨境异常路径", amount: "¥186,000", risk: "中", stage: "尽调中" },
  { id: "AML2024-0410", customer: "商户 MCH008001", scenario: "行业集中度异常", amount: "¥920,000", risk: "中", stage: "已上报" },
];

const AmlPage = () => (
  <AdminLayout>
    <PageHeader
      title="反洗钱系统"
      description="可疑交易监测、客户尽职调查、可疑案例报告与报送管理"
    >
      <Button size="sm" variant="outline">
        导出案例
      </Button>
    </PageHeader>
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: "在办案例", value: "23" },
          { label: "本月报送", value: "7" },
          { label: "名单筛查命中(今日)", value: "42" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="text-2xl font-semibold mt-1">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardContent className="pt-6">
          <h3 className="font-medium mb-4">可疑案例</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>案例编号</TableHead>
                <TableHead>客户/商户</TableHead>
                <TableHead>可疑场景</TableHead>
                <TableHead>涉及金额</TableHead>
                <TableHead>风险等级</TableHead>
                <TableHead>阶段</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cases.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-mono text-xs">{c.id}</TableCell>
                  <TableCell className="font-medium">{c.customer}</TableCell>
                  <TableCell>{c.scenario}</TableCell>
                  <TableCell>{c.amount}</TableCell>
                  <TableCell>
                    <Badge variant={c.risk === "高" ? "destructive" : "secondary"}>{c.risk}</Badge>
                  </TableCell>
                  <TableCell>{c.stage}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      打开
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

export default AmlPage;

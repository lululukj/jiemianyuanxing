import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const ruleHits = [
  { id: "AF20240409001", txnId: "TXN8849201", rule: "异地大额交易", score: 86, action: "拦截", time: "2024-04-09 14:22:11", status: "已处置" },
  { id: "AF20240409002", txnId: "TXN8849156", rule: "设备指纹异常", score: 72, action: "人工复核", time: "2024-04-09 14:18:03", status: "待复核" },
  { id: "AF20240409003", txnId: "TXN8849022", rule: "短时多笔支付", score: 65, action: "加强验证", time: "2024-04-09 14:05:44", status: "已通过" },
];

const AntiFraudPage = () => (
  <AdminLayout>
    <PageHeader
      title="交易反欺诈"
      description="实时规则引擎与模型评分，识别可疑交易并自动处置"
    >
      <Button size="sm" variant="outline">
        规则配置
      </Button>
    </PageHeader>
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: "今日拦截数", value: "128" },
          { label: "待复核", value: "14" },
          { label: "模型平均延迟", value: "38ms" },
          { label: "规则命中率", value: "99.2%" },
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
          <h3 className="font-medium mb-4">近期命中记录</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>命中编号</TableHead>
                <TableHead>交易单号</TableHead>
                <TableHead>规则/模型</TableHead>
                <TableHead>风险分</TableHead>
                <TableHead>处置动作</TableHead>
                <TableHead>时间</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ruleHits.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-mono text-xs">{r.id}</TableCell>
                  <TableCell className="font-mono text-xs">{r.txnId}</TableCell>
                  <TableCell className="font-medium">{r.rule}</TableCell>
                  <TableCell>{r.score}</TableCell>
                  <TableCell>{r.action}</TableCell>
                  <TableCell className="text-xs">{r.time}</TableCell>
                  <TableCell>
                    <Badge variant={r.status === "待复核" ? "secondary" : "default"}>{r.status}</Badge>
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

export default AntiFraudPage;

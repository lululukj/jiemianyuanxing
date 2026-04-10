import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Plus } from "lucide-react";

const workflows = [
  { id: "WF001", name: "退款审批流程", trigger: "退款金额>¥1000", steps: "申请→主管审批→财务确认→执行", status: true, lastRun: "2024-04-01 15:00" },
  { id: "WF002", name: "商户入驻流程", trigger: "新商户注册", steps: "资料提交→资质审核→签约→开通", status: true, lastRun: "2024-03-30 10:00" },
  { id: "WF003", name: "大额交易预警", trigger: "单笔>¥10万", steps: "系统预警→风控审核→放行/拦截", status: true, lastRun: "2024-04-01 14:25" },
  { id: "WF004", name: "渠道切换流程", trigger: "手动触发", steps: "发起申请→技术确认→灰度切换→全量", status: false, lastRun: "2024-03-15 09:00" },
];

const WorkflowPage = () => (
  <AdminLayout>
    <PageHeader title="流程编排" description="配置和管理业务流程">
      <Button size="sm"><Plus className="h-4 w-4 mr-1" />新增流程</Button>
    </PageHeader>
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>流程编号</TableHead>
              <TableHead>流程名称</TableHead>
              <TableHead>触发条件</TableHead>
              <TableHead>流程步骤</TableHead>
              <TableHead>启用</TableHead>
              <TableHead>最近执行</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {workflows.map((w) => (
              <TableRow key={w.id}>
                <TableCell className="font-mono text-xs">{w.id}</TableCell>
                <TableCell className="font-medium">{w.name}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{w.trigger}</TableCell>
                <TableCell className="text-xs max-w-[250px]">{w.steps}</TableCell>
                <TableCell><Switch defaultChecked={w.status} /></TableCell>
                <TableCell className="text-xs text-muted-foreground">{w.lastRun}</TableCell>
                <TableCell><Button variant="ghost" size="sm">编辑</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default WorkflowPage;

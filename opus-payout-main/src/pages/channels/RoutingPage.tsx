import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Plus } from "lucide-react";

const rules = [
  { id: "R001", name: "费率优先策略", type: "费率", description: "按费率从低到高选择通道", priority: 1, channels: "银联→支付宝→微信", status: true },
  { id: "R002", name: "成功率优先策略", type: "成功率", description: "按历史成功率选择通道", priority: 2, channels: "微信→支付宝→银联", status: true },
  { id: "R003", name: "权重分配策略", type: "权重", description: "按通道权重比例分配流量", priority: 3, channels: "微信40%/支付宝35%/银联25%", status: false },
  { id: "R004", name: "大额交易路由", type: "金额", description: "大于1万元走银联通道", priority: 4, channels: "银联", status: true },
  { id: "R005", name: "降级兜底策略", type: "降级", description: "主通道失败自动切换备用通道", priority: 5, channels: "微信→支付宝", status: true },
];

const RoutingPage = () => (
  <AdminLayout>
    <PageHeader title="渠道路由规则" description="配置路由策略：按费率、成功率、权重分配">
      <Button size="sm"><Plus className="h-4 w-4 mr-1" />新增规则</Button>
    </PageHeader>
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>规则ID</TableHead>
              <TableHead>规则名称</TableHead>
              <TableHead>策略类型</TableHead>
              <TableHead>说明</TableHead>
              <TableHead>优先级</TableHead>
              <TableHead>通道配置</TableHead>
              <TableHead>启用</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rules.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-mono text-xs">{r.id}</TableCell>
                <TableCell className="font-medium">{r.name}</TableCell>
                <TableCell><Badge variant="secondary">{r.type}</Badge></TableCell>
                <TableCell className="text-sm text-muted-foreground max-w-[200px]">{r.description}</TableCell>
                <TableCell>{r.priority}</TableCell>
                <TableCell className="text-xs">{r.channels}</TableCell>
                <TableCell><Switch defaultChecked={r.status} /></TableCell>
                <TableCell><Button variant="ghost" size="sm">编辑</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default RoutingPage;

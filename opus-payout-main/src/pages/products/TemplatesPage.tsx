import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus } from "lucide-react";

const templates = [
  { id: "TPL001", name: "电商标准版", bizLine: "电商", payMethods: "微信/支付宝/银联", rate: "0.6%", clearingCycle: "T+1", status: "启用" },
  { id: "TPL002", name: "O2O即时版", bizLine: "本地生活", payMethods: "微信/支付宝", rate: "0.55%", clearingCycle: "T+0", status: "启用" },
  { id: "TPL003", name: "企业B2B版", bizLine: "企业支付", payMethods: "银联/网银", rate: "0.3%", clearingCycle: "T+1", status: "启用" },
  { id: "TPL004", name: "跨境支付版", bizLine: "跨境", payMethods: "PayPal/Stripe", rate: "2.5%", clearingCycle: "T+3", status: "停用" },
];

const TemplatesPage = () => (
  <AdminLayout>
    <PageHeader title="产品模板管理" description="配置业务线支付产品模板（参数、费率、清算规则）">
      <Button size="sm"><Plus className="h-4 w-4 mr-1" />新增模板</Button>
    </PageHeader>
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>模板编号</TableHead>
              <TableHead>模板名称</TableHead>
              <TableHead>业务线</TableHead>
              <TableHead>支付方式</TableHead>
              <TableHead>费率</TableHead>
              <TableHead>清算周期</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {templates.map((t) => (
              <TableRow key={t.id}>
                <TableCell className="font-mono text-xs">{t.id}</TableCell>
                <TableCell className="font-medium">{t.name}</TableCell>
                <TableCell><Badge variant="secondary">{t.bizLine}</Badge></TableCell>
                <TableCell className="text-xs">{t.payMethods}</TableCell>
                <TableCell>{t.rate}</TableCell>
                <TableCell>{t.clearingCycle}</TableCell>
                <TableCell><Badge variant={t.status === "启用" ? "default" : "destructive"}>{t.status}</Badge></TableCell>
                <TableCell><Button variant="ghost" size="sm">编辑</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default TemplatesPage;

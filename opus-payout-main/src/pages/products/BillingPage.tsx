import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Plus } from "lucide-react";

const rules = [
  { id: "BIL001", name: "标准费率-微信", channel: "微信支付", type: "按比例", rate: "0.6%", minFee: "¥0.01", maxFee: "不限", status: true },
  { id: "BIL002", name: "标准费率-支付宝", channel: "支付宝", type: "按比例", rate: "0.55%", minFee: "¥0.01", maxFee: "不限", status: true },
  { id: "BIL003", name: "大额手续费", channel: "银联", type: "阶梯", rate: "0.3%-0.5%", minFee: "¥1.00", maxFee: "¥50.00", status: true },
  { id: "BIL004", name: "跨境手续费", channel: "PayPal", type: "固定+比例", rate: "¥0.30+2.9%", minFee: "¥0.30", maxFee: "不限", status: false },
];

const BillingPage = () => (
  <AdminLayout>
    <PageHeader title="计费规则配置" description="配置各渠道计费规则">
      <Button size="sm"><Plus className="h-4 w-4 mr-1" />新增规则</Button>
    </PageHeader>
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>规则编号</TableHead>
              <TableHead>规则名称</TableHead>
              <TableHead>渠道</TableHead>
              <TableHead>计费方式</TableHead>
              <TableHead>费率</TableHead>
              <TableHead>最低手续费</TableHead>
              <TableHead>最高手续费</TableHead>
              <TableHead>启用</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rules.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-mono text-xs">{r.id}</TableCell>
                <TableCell className="font-medium">{r.name}</TableCell>
                <TableCell>{r.channel}</TableCell>
                <TableCell><Badge variant="secondary">{r.type}</Badge></TableCell>
                <TableCell>{r.rate}</TableCell>
                <TableCell className="text-xs">{r.minFee}</TableCell>
                <TableCell className="text-xs">{r.maxFee}</TableCell>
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

export default BillingPage;

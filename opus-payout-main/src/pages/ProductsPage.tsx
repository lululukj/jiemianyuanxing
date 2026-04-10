import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus } from "lucide-react";

const products = [
  { id: "PRD001", name: "即时到账", code: "INSTANT_PAY", channels: "微信/支付宝/银联", merchants: 5600, status: "上线" },
  { id: "PRD002", name: "担保支付", code: "ESCROW_PAY", channels: "支付宝", merchants: 2100, status: "上线" },
  { id: "PRD003", name: "分期付款", code: "INSTALLMENT", channels: "银联/花呗", merchants: 890, status: "上线" },
  { id: "PRD004", name: "代扣服务", code: "AUTO_DEBIT", channels: "网联", merchants: 450, status: "灰度" },
  { id: "PRD005", name: "跨境支付", code: "CROSS_BORDER", channels: "VISA/Master", merchants: 120, status: "内测" },
];

const contracts = [
  { id: "CTR20240001", merchant: "星巴克咖啡", product: "即时到账", rate: "0.6%", startDate: "2024-01-01", endDate: "2025-01-01", status: "生效" },
  { id: "CTR20240002", merchant: "京东商城", product: "担保支付", rate: "0.55%", startDate: "2024-02-15", endDate: "2025-02-15", status: "生效" },
  { id: "CTR20240003", merchant: "美团外卖", product: "即时到账", rate: "0.5%", startDate: "2024-03-01", endDate: "2025-03-01", status: "待审批" },
];

const ProductsPage = () => (
  <AdminLayout>
    <PageHeader title="支付产品与合约管理" description="管理支付产品和商户合约">
      <Button size="sm"><Plus className="h-4 w-4 mr-1" />新增产品</Button>
    </PageHeader>

    <Card className="mb-6">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">支付产品</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>编号</TableHead>
              <TableHead>产品名称</TableHead>
              <TableHead>产品编码</TableHead>
              <TableHead>支持渠道</TableHead>
              <TableHead>接入商户</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((p) => (
              <TableRow key={p.id}>
                <TableCell className="font-mono text-xs">{p.id}</TableCell>
                <TableCell className="font-medium">{p.name}</TableCell>
                <TableCell className="font-mono text-xs">{p.code}</TableCell>
                <TableCell className="text-sm">{p.channels}</TableCell>
                <TableCell>{p.merchants.toLocaleString()}</TableCell>
                <TableCell>
                  <Badge variant={p.status === "上线" ? "default" : "secondary"}>{p.status}</Badge>
                </TableCell>
                <TableCell><Button variant="ghost" size="sm">编辑</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>

    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">合约管理</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>合约编号</TableHead>
              <TableHead>商户</TableHead>
              <TableHead>产品</TableHead>
              <TableHead>费率</TableHead>
              <TableHead>生效日期</TableHead>
              <TableHead>到期日期</TableHead>
              <TableHead>状态</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {contracts.map((c) => (
              <TableRow key={c.id}>
                <TableCell className="font-mono text-xs">{c.id}</TableCell>
                <TableCell>{c.merchant}</TableCell>
                <TableCell>{c.product}</TableCell>
                <TableCell>{c.rate}</TableCell>
                <TableCell className="text-xs">{c.startDate}</TableCell>
                <TableCell className="text-xs">{c.endDate}</TableCell>
                <TableCell>
                  <Badge variant={c.status === "生效" ? "default" : "secondary"}>{c.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default ProductsPage;

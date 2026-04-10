import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus } from "lucide-react";

const cashiers = [
  { id: "CSH001", name: "线上收银台-标准版", type: "H5", merchants: 2340, status: "启用", updated: "2024-03-28" },
  { id: "CSH002", name: "APP收银台-iOS", type: "SDK", merchants: 1856, status: "启用", updated: "2024-03-25" },
  { id: "CSH003", name: "小程序收银台", type: "小程序", merchants: 3210, status: "启用", updated: "2024-03-20" },
  { id: "CSH004", name: "PC端收银台", type: "Web", merchants: 890, status: "停用", updated: "2024-02-15" },
  { id: "CSH005", name: "扫码收银台", type: "二维码", merchants: 4520, status: "启用", updated: "2024-03-30" },
];

const CheckoutPage = () => (
  <AdminLayout>
    <PageHeader title="收银管理" description="管理收银台配置与商户接入">
      <Button size="sm"><Plus className="h-4 w-4 mr-1" />新增收银台</Button>
    </PageHeader>

    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">收银台列表</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>编号</TableHead>
              <TableHead>收银台名称</TableHead>
              <TableHead>类型</TableHead>
              <TableHead>接入商户数</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>更新时间</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cashiers.map((c) => (
              <TableRow key={c.id}>
                <TableCell className="font-mono text-xs">{c.id}</TableCell>
                <TableCell className="font-medium">{c.name}</TableCell>
                <TableCell><Badge variant="secondary">{c.type}</Badge></TableCell>
                <TableCell>{c.merchants.toLocaleString()}</TableCell>
                <TableCell>
                  <Badge variant={c.status === "启用" ? "default" : "secondary"}>{c.status}</Badge>
                </TableCell>
                <TableCell className="text-muted-foreground text-xs">{c.updated}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm">编辑</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default CheckoutPage;

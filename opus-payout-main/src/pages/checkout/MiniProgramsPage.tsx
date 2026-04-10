import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus } from "lucide-react";

const miniPrograms = [
  { id: "MP001", name: "星巴克小程序", appId: "wx1234567890", platform: "微信", status: "已上线", version: "v2.3.1", updated: "2024-03-28" },
  { id: "MP002", name: "美团到店小程序", appId: "wx0987654321", platform: "微信", status: "已上线", version: "v1.8.0", updated: "2024-03-25" },
  { id: "MP003", name: "京东购物小程序", appId: "ali2024001", platform: "支付宝", status: "审核中", version: "v3.0.0", updated: "2024-04-01" },
  { id: "MP004", name: "拼多多拼团", appId: "wx5678901234", platform: "微信", status: "已下线", version: "v1.2.0", updated: "2024-02-15" },
];

const MiniProgramsPage = () => (
  <AdminLayout>
    <PageHeader title="小程序管理" description="管理支付相关小程序应用">
      <Button size="sm"><Plus className="h-4 w-4 mr-1" />新增小程序</Button>
    </PageHeader>
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>编号</TableHead>
              <TableHead>名称</TableHead>
              <TableHead>AppID</TableHead>
              <TableHead>平台</TableHead>
              <TableHead>版本</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>更新时间</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {miniPrograms.map((mp) => (
              <TableRow key={mp.id}>
                <TableCell className="font-mono text-xs">{mp.id}</TableCell>
                <TableCell className="font-medium">{mp.name}</TableCell>
                <TableCell className="font-mono text-xs">{mp.appId}</TableCell>
                <TableCell>{mp.platform}</TableCell>
                <TableCell><Badge variant="outline">{mp.version}</Badge></TableCell>
                <TableCell><Badge variant={mp.status === "已上线" ? "default" : mp.status === "已下线" ? "destructive" : "secondary"}>{mp.status}</Badge></TableCell>
                <TableCell className="text-xs text-muted-foreground">{mp.updated}</TableCell>
                <TableCell><Button variant="ghost" size="sm">管理</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default MiniProgramsPage;

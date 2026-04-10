import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Plus } from "lucide-react";

const customers = [
  { id: "MER001", name: "星巴克咖啡（中国）", type: "企业", contact: "张经理", phone: "138****8001", products: 3, status: "正常", joined: "2023-06-15" },
  { id: "MER002", name: "美团外卖", type: "企业", contact: "李总监", phone: "139****8002", products: 2, status: "正常", joined: "2023-08-20" },
  { id: "MER003", name: "京东商城", type: "企业", contact: "王经理", phone: "137****8003", products: 4, status: "正常", joined: "2023-05-10" },
  { id: "MER004", name: "小李便利店", type: "个体", contact: "李老板", phone: "136****8004", products: 1, status: "审核中", joined: "2024-03-28" },
  { id: "MER005", name: "拼多多", type: "企业", contact: "赵经理", phone: "135****8005", products: 2, status: "正常", joined: "2023-09-01" },
  { id: "MER006", name: "滴滴出行", type: "企业", contact: "孙总", phone: "138****8006", products: 3, status: "冻结", joined: "2023-04-12" },
];

const CustomersPage = () => (
  <AdminLayout>
    <PageHeader title="客户管理" description="管理商户和客户信息">
      <Button size="sm"><Plus className="h-4 w-4 mr-1" />新增客户</Button>
    </PageHeader>

    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">客户列表</CardTitle>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="搜索商户名称..." className="pl-8 w-64" />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>商户号</TableHead>
              <TableHead>商户名称</TableHead>
              <TableHead>类型</TableHead>
              <TableHead>联系人</TableHead>
              <TableHead>电话</TableHead>
              <TableHead>接入产品</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>入驻时间</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {customers.map((c) => (
              <TableRow key={c.id}>
                <TableCell className="font-mono text-xs">{c.id}</TableCell>
                <TableCell className="font-medium">{c.name}</TableCell>
                <TableCell><Badge variant="secondary">{c.type}</Badge></TableCell>
                <TableCell>{c.contact}</TableCell>
                <TableCell className="font-mono text-xs">{c.phone}</TableCell>
                <TableCell>{c.products}个</TableCell>
                <TableCell>
                  <Badge variant={c.status === "正常" ? "default" : c.status === "冻结" ? "destructive" : "secondary"}>
                    {c.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">{c.joined}</TableCell>
                <TableCell><Button variant="ghost" size="sm">详情</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default CustomersPage;

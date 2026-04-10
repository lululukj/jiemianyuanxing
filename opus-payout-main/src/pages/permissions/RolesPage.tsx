import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus } from "lucide-react";

const roles = [
  { id: "ROLE001", name: "超级管理员", description: "拥有所有权限", users: 2, status: "系统角色" },
  { id: "ROLE002", name: "财务管理员", description: "管理账务、结算、报表", users: 5, status: "自定义" },
  { id: "ROLE003", name: "运营管理员", description: "管理交易、商户、客户", users: 8, status: "自定义" },
  { id: "ROLE004", name: "风控管理员", description: "管理风控规则和审核", users: 3, status: "自定义" },
  { id: "ROLE005", name: "只读用户", description: "仅查看权限", users: 15, status: "自定义" },
];

const operators = [
  { id: "OP001", name: "管理员A", email: "admin@pay.com", role: "超级管理员", lastLogin: "2024-04-01 14:00", status: "在线" },
  { id: "OP002", name: "财务B", email: "finance@pay.com", role: "财务管理员", lastLogin: "2024-04-01 10:30", status: "离线" },
  { id: "OP003", name: "运营C", email: "ops@pay.com", role: "运营管理员", lastLogin: "2024-04-01 13:45", status: "在线" },
];

const RolesPage = () => (
  <AdminLayout>
    <PageHeader title="角色权限" description="管理后台操作员的角色和权限">
      <Button size="sm"><Plus className="h-4 w-4 mr-1" />新增角色</Button>
    </PageHeader>
    <Tabs defaultValue="roles">
      <TabsList>
        <TabsTrigger value="roles">角色管理</TabsTrigger>
        <TabsTrigger value="operators">操作员管理</TabsTrigger>
      </TabsList>
      <TabsContent value="roles">
        <Card>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>角色ID</TableHead>
                  <TableHead>角色名称</TableHead>
                  <TableHead>描述</TableHead>
                  <TableHead>关联用户数</TableHead>
                  <TableHead>类型</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {roles.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="font-mono text-xs">{r.id}</TableCell>
                    <TableCell className="font-medium">{r.name}</TableCell>
                    <TableCell className="text-muted-foreground">{r.description}</TableCell>
                    <TableCell>{r.users}</TableCell>
                    <TableCell><Badge variant={r.status === "系统角色" ? "default" : "secondary"}>{r.status}</Badge></TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">权限配置</Button>
                        <Button variant="ghost" size="sm">编辑</Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="operators">
        <Card>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>操作员ID</TableHead>
                  <TableHead>姓名</TableHead>
                  <TableHead>邮箱</TableHead>
                  <TableHead>角色</TableHead>
                  <TableHead>最后登录</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {operators.map((o) => (
                  <TableRow key={o.id}>
                    <TableCell className="font-mono text-xs">{o.id}</TableCell>
                    <TableCell className="font-medium">{o.name}</TableCell>
                    <TableCell className="text-xs">{o.email}</TableCell>
                    <TableCell><Badge variant="secondary">{o.role}</Badge></TableCell>
                    <TableCell className="text-xs text-muted-foreground">{o.lastLogin}</TableCell>
                    <TableCell><Badge variant={o.status === "在线" ? "default" : "secondary"}>{o.status}</Badge></TableCell>
                    <TableCell><Button variant="ghost" size="sm">编辑</Button></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  </AdminLayout>
);

export default RolesPage;

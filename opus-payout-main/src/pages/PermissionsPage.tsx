import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const roles = [
  { id: "ROLE001", name: "超级管理员", users: 2, permissions: "全部权限", status: "系统" },
  { id: "ROLE002", name: "运营经理", users: 5, permissions: "交易查看/收银管理/客户管理", status: "自定义" },
  { id: "ROLE003", name: "财务主管", users: 3, permissions: "账务管理/结算管理/报表导出", status: "自定义" },
  { id: "ROLE004", name: "风控专员", users: 4, permissions: "风控管理/交易查看", status: "自定义" },
  { id: "ROLE005", name: "客服人员", users: 12, permissions: "交易查看/客户查看", status: "自定义" },
];

const users = [
  { id: "USR001", name: "张管理", email: "admin@pay.com", role: "超级管理员", lastLogin: "2024-04-01 14:30", status: "在线" },
  { id: "USR002", name: "李运营", email: "liops@pay.com", role: "运营经理", lastLogin: "2024-04-01 13:45", status: "在线" },
  { id: "USR003", name: "王财务", email: "wangfin@pay.com", role: "财务主管", lastLogin: "2024-04-01 10:20", status: "离线" },
  { id: "USR004", name: "赵风控", email: "zhaorisk@pay.com", role: "风控专员", lastLogin: "2024-04-01 14:28", status: "在线" },
  { id: "USR005", name: "孙客服", email: "suncs@pay.com", role: "客服人员", lastLogin: "2024-03-31 18:00", status: "离线" },
];

const PermissionsPage = () => (
  <AdminLayout>
    <PageHeader title="权限管理" description="管理用户角色与访问权限">
      <Button size="sm"><Plus className="h-4 w-4 mr-1" />新增角色</Button>
    </PageHeader>

    <Tabs defaultValue="roles">
      <TabsList>
        <TabsTrigger value="roles">角色管理</TabsTrigger>
        <TabsTrigger value="users">用户管理</TabsTrigger>
      </TabsList>
      <TabsContent value="roles">
        <Card>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>角色编号</TableHead>
                  <TableHead>角色名称</TableHead>
                  <TableHead>用户数</TableHead>
                  <TableHead>权限范围</TableHead>
                  <TableHead>类型</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {roles.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="font-mono text-xs">{r.id}</TableCell>
                    <TableCell className="font-medium">{r.name}</TableCell>
                    <TableCell>{r.users}</TableCell>
                    <TableCell className="text-sm text-muted-foreground max-w-[300px] truncate">{r.permissions}</TableCell>
                    <TableCell><Badge variant={r.status === "系统" ? "default" : "secondary"}>{r.status}</Badge></TableCell>
                    <TableCell><Button variant="ghost" size="sm" disabled={r.status === "系统"}>编辑</Button></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="users">
        <Card>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>用户ID</TableHead>
                  <TableHead>姓名</TableHead>
                  <TableHead>邮箱</TableHead>
                  <TableHead>角色</TableHead>
                  <TableHead>最后登录</TableHead>
                  <TableHead>状态</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell className="font-mono text-xs">{u.id}</TableCell>
                    <TableCell className="font-medium">{u.name}</TableCell>
                    <TableCell className="text-sm">{u.email}</TableCell>
                    <TableCell><Badge variant="secondary">{u.role}</Badge></TableCell>
                    <TableCell className="text-xs text-muted-foreground">{u.lastLogin}</TableCell>
                    <TableCell>
                      <Badge variant={u.status === "在线" ? "default" : "secondary"}>{u.status}</Badge>
                    </TableCell>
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

export default PermissionsPage;

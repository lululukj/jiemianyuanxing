import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { UserCog, Plus, Edit, Trash2, Shield } from "lucide-react";

const users = [
  { name: "管理员", username: "admin", role: "超级管理员", department: "系统", status: "active", lastLogin: "2024-03-15 14:30" },
  { name: "陈审核员", username: "chen_审核", role: "审核专员", department: "品牌准入", status: "active", lastLogin: "2024-03-15 10:20" },
  { name: "王经理", username: "wang_mgr", role: "品牌经理", department: "品牌运营", status: "active", lastLogin: "2024-03-14 16:00" },
  { name: "李数据", username: "li_data", role: "数据分析师", department: "数据中心", status: "active", lastLogin: "2024-03-14 09:00" },
  { name: "赵实习", username: "zhao_intern", role: "只读用户", department: "品牌运营", status: "inactive", lastLogin: "2024-03-01 10:00" },
];

const roles = [
  { name: "超级管理员", permissions: "全部权限", users: 1 },
  { name: "审核专员", permissions: "品牌准入、资质审核、物料审核", users: 3 },
  { name: "品牌经理", permissions: "品牌档案、数据查看、活动管理", users: 5 },
  { name: "数据分析师", permissions: "数据看板、报表导出", users: 2 },
  { name: "只读用户", permissions: "仅查看", users: 4 },
];

export default function UsersPermissions() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="page-header">用户与权限管理</h1><p className="page-description">管理系统用户账号与角色权限</p></div>
        <Button><Plus className="h-4 w-4 mr-1" />添加用户</Button>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">用户列表</h2>
          <Card>
            <Table>
              <TableHeader><TableRow><TableHead>用户</TableHead><TableHead>角色</TableHead><TableHead>部门</TableHead><TableHead>状态</TableHead><TableHead>操作</TableHead></TableRow></TableHeader>
              <TableBody>
                {users.map((u) => (
                  <TableRow key={u.username}>
                    <TableCell><div className="flex items-center gap-2"><Avatar className="h-7 w-7"><AvatarFallback className="bg-primary/10 text-primary text-xs">{u.name[0]}</AvatarFallback></Avatar><span className="font-medium text-sm">{u.name}</span></div></TableCell>
                    <TableCell><Badge variant="secondary" className="text-xs">{u.role}</Badge></TableCell>
                    <TableCell className="text-sm">{u.department}</TableCell>
                    <TableCell><span className={u.status === "active" ? "status-badge-success" : "status-badge-neutral"}>{u.status === "active" ? "启用" : "停用"}</span></TableCell>
                    <TableCell><div className="flex gap-1"><Button variant="ghost" size="sm"><Edit className="h-3 w-3" /></Button><Button variant="ghost" size="sm" className="text-destructive"><Trash2 className="h-3 w-3" /></Button></div></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold">角色配置</h2>
          <Card>
            <Table>
              <TableHeader><TableRow><TableHead>角色名</TableHead><TableHead>权限范围</TableHead><TableHead>用户数</TableHead><TableHead>操作</TableHead></TableRow></TableHeader>
              <TableBody>
                {roles.map((r) => (
                  <TableRow key={r.name}>
                    <TableCell className="font-medium"><div className="flex items-center gap-1"><Shield className="h-3 w-3 text-primary" />{r.name}</div></TableCell>
                    <TableCell className="text-sm text-muted-foreground max-w-[200px] truncate">{r.permissions}</TableCell>
                    <TableCell>{r.users}</TableCell>
                    <TableCell><Button variant="ghost" size="sm"><Edit className="h-3 w-3" /></Button></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>
      </div>
    </div>
  );
}

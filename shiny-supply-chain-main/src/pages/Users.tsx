import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Search, Plus, MoreHorizontal } from "lucide-react";

const users = [
  { name: "张伟", email: "zhang.wei@qx-jj.com", role: "超级管理员", dept: "平台运营", status: "在线", lastLogin: "2026-04-08 09:15" },
  { name: "李芳", email: "li.fang@qx-jj.com", role: "风控审核员", dept: "风控部", status: "在线", lastLogin: "2026-04-08 08:30" },
  { name: "王磊", email: "wang.lei@qx-jj.com", role: "业务经理", dept: "业务部", status: "离线", lastLogin: "2026-04-07 17:45" },
  { name: "陈静", email: "chen.jing@qx-jj.com", role: "财务专员", dept: "财务部", status: "在线", lastLogin: "2026-04-08 09:00" },
  { name: "赵明", email: "zhao.ming@qx-jj.com", role: "业务经理", dept: "业务部", status: "离线", lastLogin: "2026-04-06 16:20" },
  { name: "刘洋", email: "liu.yang@qx-jj.com", role: "系统管理员", dept: "技术部", status: "在线", lastLogin: "2026-04-08 08:00" },
  { name: "孙丽", email: "sun.li@qx-jj.com", role: "客户经理", dept: "客服部", status: "离线", lastLogin: "2026-04-07 14:30" },
];

const roleColor: Record<string, string> = {
  超级管理员: "bg-destructive/10 text-destructive",
  风控审核员: "bg-warning/10 text-warning",
  业务经理: "bg-primary/10 text-primary",
  财务专员: "bg-success/10 text-success",
  系统管理员: "bg-info/10 text-info",
  客户经理: "bg-accent/10 text-accent",
};

const Users = () => {
  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">用户管理</h1>
          <p className="text-sm text-muted-foreground">系统用户账号与权限管理</p>
        </div>
        <Button className="gap-2"><Plus className="h-4 w-4" /> 添加用户</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[
          { label: "总用户数", value: "86" },
          { label: "在线用户", value: "34" },
          { label: "管理员", value: "8" },
          { label: "本月新增", value: "5" },
        ].map((s) => (
          <Card key={s.label} className="p-4 text-center">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-bold mt-1">{s.value}</p>
          </Card>
        ))}
      </div>

      <Card className="p-4">
        <div className="flex items-center gap-3">
          <Search className="h-4 w-4 text-muted-foreground" />
          <Input placeholder="搜索用户名、邮箱..." className="h-9 flex-1" />
        </div>
      </Card>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>用户</TableHead>
              <TableHead>角色</TableHead>
              <TableHead>部门</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>最近登录</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((u) => (
              <TableRow key={u.email} className="hover:bg-muted/50">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs bg-primary/10 text-primary">{u.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{u.name}</p>
                      <p className="text-xs text-muted-foreground">{u.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className={`${roleColor[u.role] || ""} text-[10px] border-0`}>{u.role}</Badge>
                </TableCell>
                <TableCell className="text-sm">{u.dept}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-1.5">
                    <span className={`h-2 w-2 rounded-full ${u.status === "在线" ? "bg-success" : "bg-muted-foreground/30"}`} />
                    <span className="text-sm">{u.status}</span>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{u.lastLogin}</TableCell>
                <TableCell><Button variant="ghost" size="sm"><MoreHorizontal className="h-4 w-4" /></Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
};

export default Users;

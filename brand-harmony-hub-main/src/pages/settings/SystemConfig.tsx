import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Database, Settings, Clock, Save } from "lucide-react";

const logs = [
  { time: "2024-03-15 14:30:25", user: "admin", action: "修改系统配置", detail: "更新邮件通知设置", ip: "192.168.1.100" },
  { time: "2024-03-15 10:15:30", user: "admin", action: "用户管理", detail: "创建用户 '李数据'", ip: "192.168.1.100" },
  { time: "2024-03-14 16:45:12", user: "chen_审核", action: "审核操作", detail: "通过品牌 '骆驼' 入驻申请", ip: "192.168.1.105" },
  { time: "2024-03-14 09:00:00", user: "system", action: "定时任务", detail: "执行品牌风险扫描", ip: "127.0.0.1" },
];

export default function SystemConfig() {
  return (
    <div className="space-y-6">
      <div><h1 className="page-header">系统配置与日志</h1><p className="page-description">系统参数配置与操作日志查询</p></div>

      <Tabs defaultValue="config">
        <TabsList><TabsTrigger value="config">系统配置</TabsTrigger><TabsTrigger value="logs">操作日志</TabsTrigger></TabsList>

        <TabsContent value="config" className="mt-4 space-y-4">
          <Card className="p-5 space-y-4">
            <h3 className="font-semibold flex items-center gap-2"><Settings className="h-4 w-4" />基础配置</h3>
            <div className="grid grid-cols-2 gap-4">
              <div><Label>系统名称</Label><Input defaultValue="群兴品牌管理系统" className="mt-1" /></div>
              <div><Label>管理员邮箱</Label><Input defaultValue="admin@company.com" className="mt-1" /></div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between"><div><Label>邮件通知</Label><p className="text-xs text-muted-foreground">审核结果自动邮件通知</p></div><Switch defaultChecked /></div>
              <div className="flex items-center justify-between"><div><Label>自动风险扫描</Label><p className="text-xs text-muted-foreground">每日自动执行品牌风险扫描</p></div><Switch defaultChecked /></div>
              <div className="flex items-center justify-between"><div><Label>库存预警推送</Label><p className="text-xs text-muted-foreground">库存低于阈值时推送通知</p></div><Switch defaultChecked /></div>
            </div>
            <Button><Save className="h-4 w-4 mr-1" />保存配置</Button>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="mt-4">
          <Card>
            <Table>
              <TableHeader><TableRow><TableHead>时间</TableHead><TableHead>用户</TableHead><TableHead>操作类型</TableHead><TableHead>详情</TableHead><TableHead>IP地址</TableHead></TableRow></TableHeader>
              <TableBody>
                {logs.map((l, i) => (
                  <TableRow key={i}>
                    <TableCell className="text-sm text-muted-foreground"><div className="flex items-center gap-1"><Clock className="h-3 w-3" />{l.time}</div></TableCell>
                    <TableCell className="font-medium">{l.user}</TableCell>
                    <TableCell>{l.action}</TableCell>
                    <TableCell className="text-sm">{l.detail}</TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">{l.ip}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

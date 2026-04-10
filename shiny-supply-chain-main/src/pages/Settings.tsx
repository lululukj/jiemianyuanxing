import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Save, Shield, Bell, Palette, Database } from "lucide-react";

const Settings = () => {
  return (
    <div className="space-y-6 max-w-[900px] mx-auto">
      <div>
        <h1 className="text-xl font-bold">系统设置</h1>
        <p className="text-sm text-muted-foreground">平台参数配置与系统管理</p>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList>
          <TabsTrigger value="general" className="gap-1.5"><Palette className="h-3.5 w-3.5" /> 基本设置</TabsTrigger>
          <TabsTrigger value="security" className="gap-1.5"><Shield className="h-3.5 w-3.5" /> 安全设置</TabsTrigger>
          <TabsTrigger value="notification" className="gap-1.5"><Bell className="h-3.5 w-3.5" /> 通知设置</TabsTrigger>
          <TabsTrigger value="system" className="gap-1.5"><Database className="h-3.5 w-3.5" /> 系统参数</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card className="p-6 space-y-6">
            <div>
              <h3 className="text-sm font-semibold mb-4">平台信息</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>平台名称</Label>
                  <Input defaultValue="群兴供应商金融系统" />
                </div>
                <div className="space-y-2">
                  <Label>平台简称</Label>
                  <Input defaultValue="群兴晋江鞋服" />
                </div>
                <div className="space-y-2">
                  <Label>联系电话</Label>
                  <Input defaultValue="0595-8560-8888" />
                </div>
                <div className="space-y-2">
                  <Label>联系邮箱</Label>
                  <Input defaultValue="admin@qx-jj.com" />
                </div>
              </div>
            </div>
            <Separator />
            <div>
              <h3 className="text-sm font-semibold mb-4">显示设置</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">数据自动刷新</p>
                    <p className="text-xs text-muted-foreground">每30秒自动更新仪表盘数据</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">显示金额千分位</p>
                    <p className="text-xs text-muted-foreground">金额数据显示千分位分隔符</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </div>
            <div className="flex justify-end">
              <Button className="gap-2"><Save className="h-4 w-4" /> 保存设置</Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card className="p-6 space-y-6">
            <h3 className="text-sm font-semibold mb-4">安全策略</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">双因子认证</p>
                  <p className="text-xs text-muted-foreground">登录时需要短信或邮件验证码</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">登录IP白名单</p>
                  <p className="text-xs text-muted-foreground">仅允许指定IP地址登录系统</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">操作审计日志</p>
                  <p className="text-xs text-muted-foreground">记录所有用户操作行为</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="space-y-2">
                  <Label>密码最小长度</Label>
                  <Select defaultValue="8">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="6">6位</SelectItem>
                      <SelectItem value="8">8位</SelectItem>
                      <SelectItem value="12">12位</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>会话超时时间</Label>
                  <Select defaultValue="30">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15分钟</SelectItem>
                      <SelectItem value="30">30分钟</SelectItem>
                      <SelectItem value="60">60分钟</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <div className="flex justify-end">
              <Button className="gap-2"><Save className="h-4 w-4" /> 保存设置</Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="notification">
          <Card className="p-6 space-y-6">
            <h3 className="text-sm font-semibold mb-4">通知配置</h3>
            <div className="space-y-4">
              {[
                { title: "融资申请通知", desc: "有新的融资申请时发送通知" },
                { title: "审批结果通知", desc: "审批完成后通知申请人" },
                { title: "还款提醒", desc: "还款日前3天发送提醒" },
                { title: "逾期告警", desc: "发生逾期时立即告警" },
                { title: "系统异常告警", desc: "系统出现异常时发送告警" },
              ].map((n) => (
                <div key={n.title} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{n.title}</p>
                    <p className="text-xs text-muted-foreground">{n.desc}</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              ))}
            </div>
            <div className="flex justify-end">
              <Button className="gap-2"><Save className="h-4 w-4" /> 保存设置</Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="system">
          <Card className="p-6 space-y-6">
            <h3 className="text-sm font-semibold mb-4">系统参数</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>默认融资利率（%）</Label>
                <Input defaultValue="6.5" type="number" />
              </div>
              <div className="space-y-2">
                <Label>最大融资期限（天）</Label>
                <Input defaultValue="365" type="number" />
              </div>
              <div className="space-y-2">
                <Label>单笔最高限额（万元）</Label>
                <Input defaultValue="500" type="number" />
              </div>
              <div className="space-y-2">
                <Label>风控阈值评分</Label>
                <Input defaultValue="60" type="number" />
              </div>
            </div>
            <div className="flex justify-end">
              <Button className="gap-2"><Save className="h-4 w-4" /> 保存设置</Button>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Settings;

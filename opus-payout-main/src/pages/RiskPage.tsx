import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ShieldAlert, Ban, Eye, Activity } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const riskEvents = [
  { id: "RSK20240401001", type: "异常交易", merchant: "未知商户A", amount: "¥98,000.00", riskLevel: "高", action: "已拦截", time: "14:30:05" },
  { id: "RSK20240401002", type: "频繁小额", merchant: "小李便利店", amount: "¥2,340.00", riskLevel: "中", action: "人工审核", time: "14:25:18" },
  { id: "RSK20240401003", type: "盗卡交易", merchant: "京东商城", amount: "¥15,600.00", riskLevel: "高", action: "已拦截", time: "14:20:33" },
  { id: "RSK20240401004", type: "洗钱嫌疑", merchant: "某贸易公司", amount: "¥500,000.00", riskLevel: "极高", action: "已冻结", time: "14:15:22" },
  { id: "RSK20240401005", type: "异地登录", merchant: "美团外卖", amount: "-", riskLevel: "低", action: "已通过", time: "14:10:11" },
];

const rules = [
  { id: "RUL001", name: "单笔限额", desc: "单笔交易金额超过10万", action: "拦截", triggers: 23, status: "启用" },
  { id: "RUL002", name: "频繁交易", desc: "1小时内同商户超过50笔", action: "人工审核", triggers: 8, status: "启用" },
  { id: "RUL003", name: "异地交易", desc: "IP地址与注册地不符", action: "短信验证", triggers: 156, status: "启用" },
  { id: "RUL004", name: "夜间大额", desc: "23:00-06:00大于5万", action: "延迟结算", triggers: 12, status: "启用" },
  { id: "RUL005", name: "黑名单", desc: "命中黑名单库", action: "拦截", triggers: 3, status: "启用" },
];

const RiskPage = () => (
  <AdminLayout>
    <PageHeader title="风控与反欺诈管理" description="实时风险监控与规则管理" />

    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <StatCard title="今日拦截" value="46笔" change="¥1,230万 涉及金额" icon={ShieldAlert} />
      <StatCard title="黑名单命中" value="3笔" icon={Ban} />
      <StatCard title="人工审核中" value="12笔" icon={Eye} />
      <StatCard title="风控触发率" value="0.03%" icon={Activity} />
    </div>

    <Tabs defaultValue="events">
      <TabsList>
        <TabsTrigger value="events">风险事件</TabsTrigger>
        <TabsTrigger value="rules">风控规则</TabsTrigger>
      </TabsList>
      <TabsContent value="events">
        <Card>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>事件编号</TableHead>
                  <TableHead>风险类型</TableHead>
                  <TableHead>商户</TableHead>
                  <TableHead>金额</TableHead>
                  <TableHead>风险等级</TableHead>
                  <TableHead>处置</TableHead>
                  <TableHead>时间</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {riskEvents.map((e) => (
                  <TableRow key={e.id}>
                    <TableCell className="font-mono text-xs">{e.id}</TableCell>
                    <TableCell>{e.type}</TableCell>
                    <TableCell>{e.merchant}</TableCell>
                    <TableCell className="font-medium">{e.amount}</TableCell>
                    <TableCell>
                      <Badge variant={e.riskLevel === "极高" || e.riskLevel === "高" ? "destructive" : e.riskLevel === "中" ? "secondary" : "default"}>
                        {e.riskLevel}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={e.action === "已拦截" || e.action === "已冻结" ? "destructive" : e.action === "人工审核" ? "secondary" : "default"}>
                        {e.action}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{e.time}</TableCell>
                    <TableCell><Button variant="ghost" size="sm">详情</Button></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="rules">
        <Card>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>规则编号</TableHead>
                  <TableHead>规则名称</TableHead>
                  <TableHead>触发条件</TableHead>
                  <TableHead>处置动作</TableHead>
                  <TableHead>今日触发</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rules.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="font-mono text-xs">{r.id}</TableCell>
                    <TableCell className="font-medium">{r.name}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{r.desc}</TableCell>
                    <TableCell><Badge variant="secondary">{r.action}</Badge></TableCell>
                    <TableCell>{r.triggers}次</TableCell>
                    <TableCell><Badge variant="default">{r.status}</Badge></TableCell>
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

export default RiskPage;

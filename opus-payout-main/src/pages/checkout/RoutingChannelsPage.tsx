import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";

/** 收银侧支付通道与路由策略开关 */
const channelSwitches = [
  { id: "CH-S01", name: "微信支付-鞋服行业", category: "支付", scope: "H5/小程序", enabled: true, remark: "主收款通道" },
  { id: "CH-S02", name: "支付宝-当面付", category: "支付", scope: "门店/展铺", enabled: true, remark: "与微信互备" },
  { id: "CH-S03", name: "银联云闪付", category: "支付", scope: "全端", enabled: true, remark: "大额偏好" },
  { id: "CH-S04", name: "智能路由-费率优先", category: "路由", scope: "收银台选路", enabled: true, remark: "同渠道多机构选最低费率" },
  { id: "CH-S05", name: "智能路由-成功率优先", category: "路由", scope: "收银台选路", enabled: false, remark: "灰度中暂停" },
  { id: "CH-S06", name: "跨境路由-成本优先", category: "路由", scope: "跨境订单", enabled: true, remark: "购汇路径择优" },
];

/** 主通道异常时降级链路 */
const degradeRules = [
  {
    id: "DG001",
    primary: "微信支付-鞋服行业",
    fallback: "支付宝-当面付",
    trigger: "连续失败率 >3% 或 平均响应 >800ms",
    window: "滑动 5 分钟",
    status: "启用",
    priority: 1,
  },
  {
    id: "DG002",
    primary: "支付宝-当面付",
    fallback: "银联云闪付",
    trigger: "超时率 >5%",
    window: "滑动 10 分钟",
    status: "启用",
    priority: 2,
  },
  {
    id: "DG003",
    primary: "智能路由-费率优先",
    fallback: "智能路由-成功率优先",
    trigger: "路由决策服务异常或返回空",
    window: "单次请求",
    status: "停用",
    priority: 3,
  },
  {
    id: "DG004",
    primary: "跨境路由-成本优先",
    fallback: "固定合作行通道（人工兜底）",
    trigger: "接口不可用 >2 分钟",
    window: "即时",
    status: "启用",
    priority: 10,
  },
];

function categoryBadge(category: string) {
  if (category === "支付") return <Badge>{category}</Badge>;
  return <Badge variant="secondary">{category}</Badge>;
}

const RoutingChannelsPage = () => (
  <AdminLayout>
    <PageHeader title="路由与通道管理" description="收银场景下的支付通道与路由策略开关，以及主备通道降级策略">
      <Button size="sm" variant="outline">
        同步渠道配置
      </Button>
    </PageHeader>

    <Tabs defaultValue="switch" className="space-y-4">
      <TabsList className="grid w-full max-w-md grid-cols-2">
        <TabsTrigger value="switch">通道开关</TabsTrigger>
        <TabsTrigger value="degrade">通道降级</TabsTrigger>
      </TabsList>

      <TabsContent value="switch">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-4">
              控制收银台可用的支付通道与路由策略；关闭后新交易将不再路由至该通道或策略。
            </p>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>通道编号</TableHead>
                  <TableHead>通道名称</TableHead>
                  <TableHead>类型</TableHead>
                  <TableHead>适用范围</TableHead>
                  <TableHead>开启</TableHead>
                  <TableHead>说明</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {channelSwitches.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="font-mono text-xs">{row.id}</TableCell>
                    <TableCell className="font-medium">{row.name}</TableCell>
                    <TableCell>{categoryBadge(row.category)}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{row.scope}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Switch id={`sw-${row.id}`} defaultChecked={row.enabled} />
                        <Label htmlFor={`sw-${row.id}`} className="text-xs text-muted-foreground sr-only">
                          {row.name}
                        </Label>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm max-w-[200px]">{row.remark}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        日志
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="degrade">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-4">
              当主通道健康度低于阈值时，自动切换至备用通道或人工兜底；优先级数字越小越先匹配。
            </p>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[72px]">优先级</TableHead>
                  <TableHead>规则编号</TableHead>
                  <TableHead>主通道</TableHead>
                  <TableHead>降级通道</TableHead>
                  <TableHead>触发条件</TableHead>
                  <TableHead>统计窗口</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {degradeRules.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="font-mono text-sm">{r.priority}</TableCell>
                    <TableCell className="font-mono text-xs">{r.id}</TableCell>
                    <TableCell className="text-sm max-w-[160px]">{r.primary}</TableCell>
                    <TableCell className="text-sm max-w-[160px]">{r.fallback}</TableCell>
                    <TableCell className="text-sm text-muted-foreground max-w-[220px]">{r.trigger}</TableCell>
                    <TableCell className="text-xs whitespace-nowrap">{r.window}</TableCell>
                    <TableCell>
                      <Badge variant={r.status === "启用" ? "default" : "secondary"}>{r.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        编辑
                      </Button>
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

export default RoutingChannelsPage;

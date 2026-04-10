import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus } from "lucide-react";

/** 订单分账：按单笔支付订单拆分到多方 */
const orderSplits = [
  { id: "SPL-O001", orderId: "ORD88832001", totalAmount: "¥12,800.00", receivers: "晋江市恒锐鞋业有限公司 70% / OEM代工厂 20% / 平台 10%", status: "已分账", time: "2024-04-01 15:00:00" },
  { id: "SPL-O002", orderId: "ORD88832005", totalAmount: "¥6,750.00", receivers: "晋江腾达鞋服科技有限公司 80% / 平台 20%", status: "分账中", time: "2024-04-01 15:30:00" },
  { id: "SPL-O003", orderId: "ORD88832008", totalAmount: "¥18,900.00", receivers: "福建晋江新联鞋服有限公司 60% / 货代 25% / 平台 15%", status: "待分账", time: "2024-04-01 16:00:00" },
];

/** 余额分账：从商户可用余额向子账户/合作方划转 */
const balanceSplits = [
  { id: "SPL-B001", merchant: "晋江佰盛鞋服科技有限公司", source: "主账户可用余额", amount: "¥50,000.00", receivers: "营销子账户 40% / 区域仓保证金 60%", status: "成功", time: "2024-04-01 11:20:00" },
  { id: "SPL-B002", merchant: "福建省晋江宏达鞋业有限公司", source: "主账户可用余额", amount: "¥12,600.00", receivers: "设计外包方 100%", status: "处理中", time: "2024-04-01 13:45:00" },
  { id: "SPL-B003", merchant: "晋江百利鞋服供应链有限公司", source: "待结算余额", amount: "¥88,000.00", receivers: "上游面料商 70% / 平台服务费 30%", status: "成功", time: "2024-04-01 09:00:00" },
];

/** 退款/提现：退款路径拆分、提现出款分账 */
const refundWithdrawSplits = [
  { id: "SPL-R001", type: "退款分账", refNo: "RFD20240401001", amount: "¥2,800.00", detail: "原路退回用户 100%（关联 ORD88832001）", status: "已完成", time: "2024-04-01 16:35:00" },
  { id: "SPL-R002", type: "提现", refNo: "WD20240401088", amount: "¥100,000.00", detail: "晋江腾达鞋服科技有限公司 → 对公户（扣手续费后实付）", status: "银行处理中", time: "2024-04-01 17:10:00" },
  { id: "SPL-R003", type: "退款分账", refNo: "RFD20240401004", amount: "¥88.00", detail: "平台补贴承担 20% / 商户佰盛承担 80%", status: "已完成", time: "2024-04-01 13:50:00" },
];

const SplitPage = () => (
  <AdminLayout>
    <PageHeader title="分账管理" description="晋江鞋服商户订单分账、余额分账与退款/提现分账（演示数据与交易订单一致）">
      <Button size="sm">
        <Plus className="h-4 w-4 mr-1" />
        新建分账
      </Button>
    </PageHeader>

    <Tabs defaultValue="order" className="space-y-4">
      <TabsList className="grid w-full max-w-lg grid-cols-3">
        <TabsTrigger value="order">订单分账</TabsTrigger>
        <TabsTrigger value="balance">余额分账</TabsTrigger>
        <TabsTrigger value="refund">退款/提现</TabsTrigger>
      </TabsList>

      <TabsContent value="order">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-4">按支付订单实时或事后将结算资金拆分至商户、服务商与平台。</p>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>分账单号</TableHead>
                  <TableHead>关联订单</TableHead>
                  <TableHead>总金额</TableHead>
                  <TableHead>分账接收方</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>时间</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orderSplits.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="font-mono text-xs">{s.id}</TableCell>
                    <TableCell className="font-mono text-xs">{s.orderId}</TableCell>
                    <TableCell className="font-medium">{s.totalAmount}</TableCell>
                    <TableCell className="text-sm max-w-[280px]">{s.receivers}</TableCell>
                    <TableCell>
                      <Badge variant={s.status === "已分账" ? "default" : "secondary"}>{s.status}</Badge>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{s.time}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        详情
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="balance">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-4">从商户可用余额、待结算余额向子账户、合作方划转，不依赖单笔订单。</p>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>分账单号</TableHead>
                  <TableHead>商户</TableHead>
                  <TableHead>资金来源</TableHead>
                  <TableHead>金额</TableHead>
                  <TableHead>分账接收方</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>时间</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {balanceSplits.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="font-mono text-xs">{s.id}</TableCell>
                    <TableCell className="text-sm max-w-[200px]">{s.merchant}</TableCell>
                    <TableCell className="text-sm">{s.source}</TableCell>
                    <TableCell className="font-medium">{s.amount}</TableCell>
                    <TableCell className="text-sm max-w-[260px]">{s.receivers}</TableCell>
                    <TableCell>
                      <Badge variant={s.status === "成功" ? "default" : "secondary"}>{s.status}</Badge>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{s.time}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        详情
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="refund">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-4">退款资金路径、平台与商户承担比例；商户提现出款及手续费处理。</p>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>分账单号</TableHead>
                  <TableHead>类型</TableHead>
                  <TableHead>关联单号</TableHead>
                  <TableHead>金额</TableHead>
                  <TableHead>说明</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>时间</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {refundWithdrawSplits.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="font-mono text-xs">{s.id}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{s.type}</Badge>
                    </TableCell>
                    <TableCell className="font-mono text-xs">{s.refNo}</TableCell>
                    <TableCell className="font-medium">{s.amount}</TableCell>
                    <TableCell className="text-sm max-w-[300px]">{s.detail}</TableCell>
                    <TableCell>
                      <Badge variant={s.status === "已完成" ? "default" : "secondary"}>{s.status}</Badge>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{s.time}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        详情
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

export default SplitPage;

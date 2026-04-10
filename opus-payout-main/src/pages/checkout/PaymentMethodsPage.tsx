import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type SubMethod = {
  code: string;
  name: string;
  desc: string;
  channel?: string;
  status: "上线" | "灰度" | "停用";
  enabled: boolean;
};

const gatewaySubs: SubMethod[] = [
  { code: "GW-B2C", name: "B2C 网关", desc: "个人网银/快捷跳转至银行网关", channel: "银联/网联", status: "上线", enabled: true },
  { code: "GW-B2B", name: "B2B 网关", desc: "企业网银大额支付", channel: "银企直联", status: "上线", enabled: true },
  { code: "GW-EBANK", name: "网银支付", desc: "传统网银跳转支付", channel: "多银行", status: "上线", enabled: true },
  { code: "GW-AUTH", name: "认证支付", desc: "四要素/短信验证后扣款", channel: "银联", status: "灰度", enabled: true },
  { code: "GW-AGG", name: "聚合收银", desc: "统一收银台多通道聚合", channel: "自有", status: "上线", enabled: true },
];

const internalSubs: SubMethod[] = [
  { code: "INT-BAL", name: "余额支付", desc: "用户可用余额扣款", channel: "资金账户", status: "上线", enabled: true },
  { code: "INT-PRE", name: "预付账户", desc: "预充值账户消费", channel: "资金账户", status: "上线", enabled: true },
  { code: "INT-MKT", name: "营销账户", desc: "红包/补贴金等营销资金", channel: "营销子账", status: "上线", enabled: true },
  { code: "INT-PTS", name: "积分抵扣", desc: "积分按比例抵扣订单", channel: "会员积分", status: "上线", enabled: false },
  { code: "INT-SUB", name: "虚拟子账户", desc: "商户子账簿间划转支付", channel: "簿记", status: "灰度", enabled: true },
];

const withholdSubs: SubMethod[] = [
  { code: "WH-SINGLE", name: "单笔代扣", desc: "单笔实时发起扣款", channel: "协议通道", status: "上线", enabled: true },
  { code: "WH-BATCH", name: "批量代扣", desc: "批量文件/任务代扣", channel: "批量通道", status: "上线", enabled: true },
  { code: "WH-AGREE", name: "协议代扣", desc: "签约授权后代扣", channel: "银联/网联", status: "上线", enabled: true },
  { code: "WH-CYCLE", name: "周期性代扣", desc: "按周期（月/季）自动扣款", channel: "定时任务", status: "上线", enabled: true },
  { code: "WH-RT", name: "实时代扣", desc: "高时效场景实时扣款", channel: "实时路由", status: "灰度", enabled: true },
];

const crossBorderSubs: SubMethod[] = [
  { code: "CB-ACQ", name: "跨境收单", desc: "境外卡/钱包收单", channel: "国际卡组织", status: "上线", enabled: true },
  { code: "CB-REM", name: "跨境汇款", desc: "跨境货款/劳务汇款", channel: "合作银行", status: "上线", enabled: true },
  { code: "CB-FX", name: "跨境购汇", desc: "合规购汇与付汇", channel: "外汇合作行", status: "灰度", enabled: true },
  { code: "CB-SETTLE", name: "外币结算", desc: "多币种清算与结汇", channel: "清算网络", status: "上线", enabled: true },
  { code: "CB-CUSTOMS", name: "海关备案", desc: "跨境电商海关推送与单证", channel: "监管接口", status: "上线", enabled: true },
];

const quickSubs: SubMethod[] = [
  { code: "QK-DEBIT", name: "借记卡快捷", desc: "绑卡后免跳转快捷支付", channel: "银联/网联", status: "上线", enabled: true },
  { code: "QK-SIGN", name: "快捷签约", desc: "首次签约后续一键支付", channel: "多银行", status: "上线", enabled: true },
  { code: "QK-NOPIN", name: "免密支付", desc: "小额免密/生物识别", channel: "银联", status: "上线", enabled: true },
  { code: "QK-MICRO", name: "小额免验", desc: "限额内免短信验证", channel: "风控策略", status: "灰度", enabled: true },
  { code: "QK-BIND", name: "一键绑卡", desc: "合作行 H5 一键绑卡", channel: "银行 SDK", status: "上线", enabled: true },
];

const tabConfig = [
  { value: "gateway", label: "网关支付", items: gatewaySubs },
  { value: "internal", label: "内部账户支付", items: internalSubs },
  { value: "withhold", label: "代扣", items: withholdSubs },
  { value: "cross", label: "跨境支付", items: crossBorderSubs },
  { value: "quick", label: "快捷支付", items: quickSubs },
] as const;

function SubMethodTable({ items }: { items: SubMethod[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">细分编码</TableHead>
          <TableHead>细分名称</TableHead>
          <TableHead className="hidden md:table-cell">说明</TableHead>
          <TableHead className="hidden lg:table-cell">通道/依赖</TableHead>
          <TableHead>状态</TableHead>
          <TableHead>启用</TableHead>
          <TableHead className="text-right">操作</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((row) => (
          <TableRow key={row.code}>
            <TableCell className="font-mono text-xs">{row.code}</TableCell>
            <TableCell className="font-medium">{row.name}</TableCell>
            <TableCell className="hidden md:table-cell text-sm text-muted-foreground max-w-[280px]">{row.desc}</TableCell>
            <TableCell className="hidden lg:table-cell text-sm">{row.channel ?? "—"}</TableCell>
            <TableCell>
              <Badge
                variant={row.status === "上线" ? "default" : row.status === "灰度" ? "secondary" : "outline"}
              >
                {row.status}
              </Badge>
            </TableCell>
            <TableCell>
              <Switch defaultChecked={row.enabled} />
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
  );
}

const PaymentMethodsPage = () => (
  <AdminLayout>
    <PageHeader
      title="支付方式管理"
      description="按大类维护支付方式，并对每类下的细分能力单独启用与配置"
    >
      <Button size="sm" variant="outline">
        导出清单
      </Button>
    </PageHeader>

    <Card>
      <CardContent className="pt-6">
        <Tabs defaultValue="gateway" className="w-full">
          <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 bg-muted/50 p-1">
            {tabConfig.map((t) => (
              <TabsTrigger key={t.value} value={t.value} className="text-xs sm:text-sm">
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {tabConfig.map((t) => (
            <TabsContent key={t.value} value={t.value} className="mt-6">
              <p className="text-sm text-muted-foreground mb-4">
                {t.label} — 以下为该大类下的细分支付方式，可独立开关与路由配置。
              </p>
              <SubMethodTable items={t.items} />
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default PaymentMethodsPage;

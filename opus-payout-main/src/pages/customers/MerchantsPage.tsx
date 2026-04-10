import { useState } from "react";
import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Search, Plus } from "lucide-react";

type Merchant = {
  id: string;
  name: string;
  type: string;
  uscc: string;
  creditLevel: "AAA" | "AA" | "A" | "B";
  creditNote: string;
  contracts: string;
  services: string[];
  contact: string;
  phone: string;
  balance: string;
  status: "正常" | "冻结" | "审核中";
  created: string;
};

const merchants: Merchant[] = [
  {
    id: "M001",
    name: "晋江市恒锐鞋业有限公司",
    type: "企业",
    uscc: "91350582MA31****2X",
    creditLevel: "AAA",
    creditNote: "第三方征信良好，无司法风险",
    contracts: "服务合约生效×2；渠道合约生效×1",
    services: ["聚合收银", "分账", "对账 API", "代付"],
    contact: "张三",
    phone: "138****1234",
    balance: "¥1,285,600",
    status: "正常",
    created: "2023-06-01",
  },
  {
    id: "M002",
    name: "晋江佰盛鞋服科技有限公司",
    type: "企业",
    uscc: "91350582MA33****5Y",
    creditLevel: "AA",
    creditNote: "纳税正常，经营稳定",
    contracts: "服务合约生效×1；采购框架备案×1",
    services: ["聚合收银", "余额分账", "电子回单"],
    contact: "李四",
    phone: "139****5678",
    balance: "¥562,800",
    status: "正常",
    created: "2023-07-15",
  },
  {
    id: "M003",
    name: "福建晋江荣发体育用品有限公司",
    type: "企业",
    uscc: "91350582MA34****8K",
    creditLevel: "AA",
    creditNote: "跨境业务合规评估通过",
    contracts: "服务合约生效×2；渠道（跨境）生效×1",
    services: ["跨境收单", "购汇申报", "分账"],
    contact: "王磊",
    phone: "137****9012",
    balance: "¥892,000",
    status: "正常",
    created: "2023-08-10",
  },
  {
    id: "M004",
    name: "晋江市凯盛鞋塑有限公司",
    type: "企业",
    uscc: "91350582MA32****1N",
    creditLevel: "A",
    creditNote: "存在 1 条行政处罚（已完结）",
    contracts: "租金合约生效×1；服务合约生效×1",
    services: ["聚合收银", "代扣", "发票服务"],
    contact: "陈芳",
    phone: "136****3456",
    balance: "¥428,500",
    status: "正常",
    created: "2023-05-20",
  },
  {
    id: "M005",
    name: "晋江腾达鞋服科技有限公司",
    type: "企业",
    uscc: "91350582MA35****7Q",
    creditLevel: "AAA",
    creditNote: "经销体系完整，回款良好",
    contracts: "代理经销合约生效×1；服务合约生效×1",
    services: ["聚合收银", "分账", "提现", "营销账户"],
    contact: "林伟",
    phone: "135****1122",
    balance: "¥216,300",
    status: "正常",
    created: "2023-09-01",
  },
  {
    id: "M006",
    name: "福建省晋江宏达鞋业有限公司",
    type: "企业",
    uscc: "91350582MA30****4H",
    creditLevel: "A",
    creditNote: "新入驻未满 12 个月",
    contracts: "服务合约待生效×1",
    services: ["聚合收银", "对账 API"],
    contact: "赵敏",
    phone: "133****9988",
    balance: "¥89,200",
    status: "正常",
    created: "2024-01-12",
  },
  {
    id: "M007",
    name: "晋江百利鞋服供应链有限公司",
    type: "企业",
    uscc: "91350582MA36****9M",
    creditLevel: "AA",
    creditNote: "供应链评级 A+",
    contracts: "采购供货合约生效×2；服务合约生效×1",
    services: ["聚合收银", "分账", "代付", "电子合同"],
    contact: "周强",
    phone: "132****7766",
    balance: "¥1,050,000",
    status: "正常",
    created: "2023-11-03",
  },
  {
    id: "M008",
    name: "福建晋江新联鞋服有限公司",
    type: "企业",
    uscc: "91350582MA37****2P",
    creditLevel: "AA",
    creditNote: "外汇业务白名单",
    contracts: "服务合约生效×1；渠道合约生效×1",
    services: ["跨境收单", "聚合收银", "分账"],
    contact: "吴静",
    phone: "131****5544",
    balance: "¥678,400",
    status: "正常",
    created: "2023-07-22",
  },
];

function creditBadge(level: Merchant["creditLevel"]) {
  const variant =
    level === "AAA" ? "default" : level === "AA" ? "secondary" : "outline";
  return <Badge variant={variant}>{level}</Badge>;
}

function MerchantDetailContent({ m }: { m: Merchant }) {
  return (
    <div className="space-y-6 text-sm">
      <div>
        <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-3">基本信息</h4>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
          <div>
            <dt className="text-muted-foreground">商户编号</dt>
            <dd className="font-mono text-xs mt-0.5">{m.id}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">主体类型</dt>
            <dd className="mt-0.5">
              <Badge variant="secondary">{m.type}</Badge>
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-muted-foreground">商户名称</dt>
            <dd className="font-medium mt-0.5">{m.name}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">联系人</dt>
            <dd className="mt-0.5">{m.contact}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">联系电话</dt>
            <dd className="font-mono text-xs mt-0.5">{m.phone}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">入驻日期</dt>
            <dd className="mt-0.5">{m.created}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">账户余额</dt>
            <dd className="font-medium mt-0.5">{m.balance}</dd>
          </div>
        </dl>
      </div>

      <Separator />

      <div>
        <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-3">证照与信用</h4>
        <dl className="space-y-3">
          <div>
            <dt className="text-muted-foreground">统一社会信用代码</dt>
            <dd className="font-mono text-xs mt-1">{m.uscc}</dd>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-muted-foreground">企业信用等级</span>
            {creditBadge(m.creditLevel)}
          </div>
          <div>
            <dt className="text-muted-foreground">征信说明</dt>
            <dd className="mt-1 text-muted-foreground leading-relaxed">{m.creditNote}</dd>
          </div>
        </dl>
      </div>

      <Separator />

      <div>
        <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-3">合约与开通服务</h4>
        <div className="space-y-3">
          <div>
            <dt className="text-muted-foreground mb-1">合约情况</dt>
            <dd>{m.contracts}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground mb-2">已绑定服务</dt>
            <dd className="flex flex-wrap gap-1.5">
              {m.services.map((s) => (
                <Badge key={s} variant="outline" className="text-xs font-normal">
                  {s}
                </Badge>
              ))}
            </dd>
          </div>
        </div>
      </div>
    </div>
  );
}

const MerchantsPage = () => {
  const [detail, setDetail] = useState<Merchant | null>(null);

  return (
    <AdminLayout>
      <PageHeader title="商户/会员管理" description="列表展示核心字段，完整档案请查看详情">
        <Button size="sm">
          <Plus className="h-4 w-4 mr-1" />
          新增商户
        </Button>
      </PageHeader>
      <div className="mb-4">
        <div className="relative w-80">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="搜索商户名称/编号..." className="pl-8" />
        </div>
      </div>
      <Card>
        <CardContent className="pt-6">
          <Table className="table-fixed w-full">
            <TableHeader>
              <TableRow>
                <TableHead className="w-[84px]">商户编号</TableHead>
                <TableHead className="w-[132px] min-w-0">商户名称</TableHead>
                <TableHead className="w-[88px] whitespace-nowrap">联系人</TableHead>
                <TableHead className="w-[72px]">类型</TableHead>
                <TableHead className="w-[80px]">企业信用</TableHead>
                <TableHead className="w-[108px] text-right">账户余额</TableHead>
                <TableHead className="w-[72px]">状态</TableHead>
                <TableHead className="w-[88px] text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {merchants.map((m) => (
                <TableRow key={m.id}>
                  <TableCell className="font-mono text-xs">{m.id}</TableCell>
                  <TableCell className="min-w-0 max-w-[132px] truncate text-sm font-medium" title={m.name}>
                    {m.name}
                  </TableCell>
                  <TableCell className="text-sm">{m.contact}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="font-normal">
                      {m.type}
                    </Badge>
                  </TableCell>
                  <TableCell>{creditBadge(m.creditLevel)}</TableCell>
                  <TableCell className="text-right font-medium tabular-nums">{m.balance}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        m.status === "正常" ? "default" : m.status === "冻结" ? "destructive" : "secondary"
                      }
                    >
                      {m.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" onClick={() => setDetail(m)}>
                      详情
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={!!detail} onOpenChange={(open) => !open && setDetail(null)}>
        <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>商户详情 {detail ? `· ${detail.id}` : ""}</DialogTitle>
          </DialogHeader>
          {detail && <MerchantDetailContent m={detail} />}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
};

export default MerchantsPage;

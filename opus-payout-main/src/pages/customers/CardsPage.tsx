import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search } from "lucide-react";

type BankCard = {
  id: string;
  holder: string;
  cardNo: string;
  bank: string;
  type: "借记卡" | "信用卡";
  merchantId: string;
  /** 绑定商户全称 */
  bindMerchant: string;
  /** 用途 */
  purpose: "结算账户" | "提现账户" | "代扣协议";
  /** 认证方式 */
  verifyMethod: "四要素" | "小额打款" | "银联鉴权";
  /** 关联合约/协议 */
  linkedContract: string;
  /** 开通能力（代扣限额等） */
  capabilities: string[];
  status: "已绑定" | "已解绑" | "认证失败";
  bindTime: string;
};

const cards: BankCard[] = [
  {
    id: "CARD001",
    holder: "张三",
    cardNo: "6222****1234",
    bank: "工商银行晋江支行",
    type: "借记卡",
    merchantId: "M001",
    bindMerchant: "晋江市恒锐鞋业有限公司",
    purpose: "结算账户",
    verifyMethod: "四要素",
    linkedContract: "支付服务合约 CTR-S2024-001（结算卡备案）",
    capabilities: ["T+1 清算入账", "电子回单"],
    status: "已绑定",
    bindTime: "2024-01-10",
  },
  {
    id: "CARD002",
    holder: "李四",
    cardNo: "6228****5678",
    bank: "招商银行泉州分行",
    type: "借记卡",
    merchantId: "M002",
    bindMerchant: "晋江佰盛鞋服科技有限公司",
    purpose: "提现账户",
    verifyMethod: "小额打款",
    linkedContract: "服务合约 CTR-S2024-002（对公提现）",
    capabilities: ["单笔≤50 万", "日累计≤200 万"],
    status: "已绑定",
    bindTime: "2024-02-15",
  },
  {
    id: "CARD003",
    holder: "王磊",
    cardNo: "6217****9012",
    bank: "建设银行晋江支行",
    type: "借记卡",
    merchantId: "M003",
    bindMerchant: "福建晋江荣发体育用品有限公司",
    purpose: "代扣协议",
    verifyMethod: "银联鉴权",
    linkedContract: "代扣授权协议 + 渠道合作 CTR-Q2024-002",
    capabilities: ["协议代扣", "周期扣款"],
    status: "已解绑",
    bindTime: "2024-03-01",
  },
  {
    id: "CARD004",
    holder: "陈芳",
    cardNo: "6226****3456",
    bank: "农业银行晋江支行",
    type: "借记卡",
    merchantId: "M004",
    bindMerchant: "晋江市凯盛鞋塑有限公司",
    purpose: "结算账户",
    verifyMethod: "四要素",
    linkedContract: "租金合约 CTR-Z2024-001（租金代付卡）",
    capabilities: ["租金自动划扣", "短信通知"],
    status: "已绑定",
    bindTime: "2024-03-20",
  },
  {
    id: "CARD005",
    holder: "林伟",
    cardNo: "6212****8899",
    bank: "兴业银行晋江支行",
    type: "借记卡",
    merchantId: "M005",
    bindMerchant: "晋江腾达鞋服科技有限公司",
    purpose: "提现账户",
    verifyMethod: "小额打款",
    linkedContract: "代理经销合约 CTR-D2024-001（返佣提现）",
    capabilities: ["实时到账", "手续费 0"],
    status: "已绑定",
    bindTime: "2024-04-01",
  },
];

const CardsPage = () => (
  <AdminLayout>
      <PageHeader title="卡管理" description="结算卡、提现卡与代扣协议卡，及认证方式、关联合约与开通能力" />
    <div className="mb-4">
      <div className="relative w-80">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input placeholder="搜索持卡人/卡号后四位/商户..." className="pl-8" />
      </div>
    </div>
    <Card>
      <CardContent className="pt-6">
        <div className="overflow-x-auto -mx-2 px-2">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="whitespace-nowrap">编号</TableHead>
                <TableHead>持卡人</TableHead>
                <TableHead>卡号</TableHead>
                <TableHead className="min-w-[120px]">发卡行</TableHead>
                <TableHead>卡类型</TableHead>
                <TableHead>商户编号</TableHead>
                <TableHead className="min-w-[180px]">绑定商户</TableHead>
                <TableHead>用途</TableHead>
                <TableHead>认证方式</TableHead>
                <TableHead className="min-w-[200px]">关联合约</TableHead>
                <TableHead className="min-w-[160px]">开通能力</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>绑定时间</TableHead>
                <TableHead className="whitespace-nowrap">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cards.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-mono text-xs align-top">{c.id}</TableCell>
                  <TableCell className="align-top">{c.holder}</TableCell>
                  <TableCell className="font-mono text-xs align-top">{c.cardNo}</TableCell>
                  <TableCell className="text-sm align-top">{c.bank}</TableCell>
                  <TableCell className="align-top">
                    <Badge variant="secondary">{c.type}</Badge>
                  </TableCell>
                  <TableCell className="font-mono text-xs align-top">{c.merchantId}</TableCell>
                  <TableCell className="text-sm align-top">{c.bindMerchant}</TableCell>
                  <TableCell className="align-top">
                    <Badge variant="outline">{c.purpose}</Badge>
                  </TableCell>
                  <TableCell className="align-top text-sm">{c.verifyMethod}</TableCell>
                  <TableCell className="text-xs text-muted-foreground align-top max-w-[240px]">{c.linkedContract}</TableCell>
                  <TableCell className="align-top">
                    <div className="flex flex-wrap items-center gap-1">
                      {c.capabilities.map((x) => (
                        <Badge key={x} variant="outline" className="text-xs font-normal">
                          {x}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="align-top">
                    <Badge variant={c.status === "已绑定" ? "default" : "secondary"}>{c.status}</Badge>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground whitespace-nowrap align-top">{c.bindTime}</TableCell>
                  <TableCell className="align-top">
                    <Button variant="ghost" size="sm">
                      管理
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default CardsPage;

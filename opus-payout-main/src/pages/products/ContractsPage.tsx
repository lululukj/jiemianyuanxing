import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus } from "lucide-react";

/** 服务合约：支付、清结算、系统与增值服务等 */
const serviceContracts = [
  {
    id: "CTR-S2024-001",
    party: "晋江市恒锐鞋业有限公司",
    title: "支付与清结算服务协议",
    clause: "支付手续费 0.60%，T+1 结算",
    startDate: "2024-01-01",
    endDate: "2024-12-31",
    status: "生效中",
  },
  {
    id: "CTR-S2024-002",
    party: "晋江佰盛鞋服科技有限公司",
    title: "商户后台与对账服务",
    clause: "年费 ¥9,800，含 API 与对账报表",
    startDate: "2024-03-01",
    endDate: "2025-02-28",
    status: "生效中",
  },
  {
    id: "CTR-S2024-003",
    party: "福建晋江荣发体育用品有限公司",
    title: "跨境收单与外汇申报服务",
    clause: "跨境手续费 2.5%+¥0.3/笔",
    startDate: "2024-06-01",
    endDate: "2025-05-31",
    status: "待生效",
  },
];

/** 租金合约：仓库、展铺、场地等 */
const rentContracts = [
  {
    id: "CTR-Z2024-001",
    party: "晋江市凯盛鞋塑有限公司",
    title: "鞋纺城产业园仓库及展铺租赁",
    clause: "月租 ¥28,900，押三付一",
    startDate: "2024-01-01",
    endDate: "2026-12-31",
    status: "生效中",
  },
  {
    id: "CTR-Z2024-002",
    party: "晋江百利鞋服供应链有限公司",
    title: "华东分仓临时堆场使用协议",
    clause: "季租 ¥45,000，按季预付",
    startDate: "2024-04-01",
    endDate: "2025-03-31",
    status: "生效中",
  },
  {
    id: "CTR-Z2024-003",
    party: "福建省晋江宏达鞋业有限公司",
    title: "品牌展厅短期展位",
    clause: "展期 15 天，合计 ¥18,600",
    startDate: "2024-05-01",
    endDate: "2024-05-15",
    status: "即将到期",
  },
];

/** 采购/供货合约 */
const procurementContracts = [
  {
    id: "CTR-C2024-001",
    buyer: "晋江佰盛鞋服科技有限公司",
    supplier: "福建晋江某某纺织有限公司",
    title: "运动鞋面料年度采购框架",
    clause: "账期月结 45 天，按订单结算",
    startDate: "2024-01-01",
    endDate: "2024-12-31",
    status: "生效中",
  },
  {
    id: "CTR-C2024-002",
    buyer: "晋江百利鞋服供应链有限公司",
    supplier: "晋江鞋底制品厂（有限合伙）",
    title: "EVA 鞋底批量供货",
    clause: "现款现货，含税到厂价",
    startDate: "2024-02-15",
    endDate: "2025-02-14",
    status: "生效中",
  },
  {
    id: "CTR-C2024-003",
    buyer: "晋江市恒锐鞋业有限公司",
    supplier: "泉州包装印务有限公司",
    title: "鞋盒与外箱采购",
    clause: "按季度招标价执行",
    startDate: "2024-03-01",
    endDate: "2025-02-28",
    status: "待生效",
  },
];

/** 渠道合作合约：与银行、清算机构、四方等 */
const channelContracts = [
  {
    id: "CTR-Q2024-001",
    merchant: "晋江市恒锐鞋业有限公司",
    channel: "中国银联 / 网联",
    title: "条码与快捷支付接入合作",
    clause: "银联借记 0.38% 封顶；网联按笔 ¥0.1+比例",
    startDate: "2024-01-01",
    endDate: "2024-12-31",
    status: "生效中",
  },
  {
    id: "CTR-Q2024-002",
    merchant: "福建晋江新联鞋服有限公司",
    channel: "合作银行跨境清算",
    title: "跨境收款与结汇通道",
    clause: "结汇点差按人行中间价 +15BP",
    startDate: "2024-04-01",
    endDate: "2025-03-31",
    status: "生效中",
  },
];

/** 代理经销合约 */
const agencyContracts = [
  {
    id: "CTR-D2024-001",
    agent: "晋江腾达鞋服科技有限公司",
    brand: "恒锐运动系列（华东区）",
    title: "区域经销与代理管理",
    clause: "季度管理费 ¥6,750，流水返点 0.8%",
    startDate: "2024-01-01",
    endDate: "2024-12-31",
    status: "生效中",
  },
  {
    id: "CTR-D2024-002",
    agent: "福建晋江荣发体育用品有限公司",
    brand: "佰盛童鞋线（闽南区）",
    title: "独家经销授权",
    clause: "首年保底进货 ¥200 万",
    startDate: "2023-06-01",
    endDate: "2024-05-31",
    status: "即将到期",
  },
];

function statusBadge(status: string) {
  const variant =
    status === "生效中"
      ? "default"
      : status === "即将到期"
        ? "destructive"
        : status === "待生效"
          ? "secondary"
          : "outline";
  return <Badge variant={variant}>{status}</Badge>;
}

const ContractsPage = () => (
  <AdminLayout>
    <PageHeader title="签约管理" description="按合约类型管理服务、租金、采购、渠道与代理等签约及生效情况">
      <Button size="sm">
        <Plus className="h-4 w-4 mr-1" />
        新增签约
      </Button>
    </PageHeader>

    <Tabs defaultValue="service" className="space-y-4">
      <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 bg-muted/50 p-1">
        <TabsTrigger value="service" className="text-xs sm:text-sm">
          服务合约
        </TabsTrigger>
        <TabsTrigger value="rent" className="text-xs sm:text-sm">
          租金合约
        </TabsTrigger>
        <TabsTrigger value="procurement" className="text-xs sm:text-sm">
          采购供货合约
        </TabsTrigger>
        <TabsTrigger value="channel" className="text-xs sm:text-sm">
          渠道合作合约
        </TabsTrigger>
        <TabsTrigger value="agency" className="text-xs sm:text-sm">
          代理经销合约
        </TabsTrigger>
      </TabsList>

      <TabsContent value="service">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-4">支付清结算、系统运维、跨境与增值服务等与平台或服务商签署的合约。</p>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>合约编号</TableHead>
                  <TableHead>签约主体</TableHead>
                  <TableHead>合约名称</TableHead>
                  <TableHead>费率/计费</TableHead>
                  <TableHead>生效日期</TableHead>
                  <TableHead>到期日期</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {serviceContracts.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-mono text-xs">{c.id}</TableCell>
                    <TableCell className="font-medium max-w-[200px]">{c.party}</TableCell>
                    <TableCell>{c.title}</TableCell>
                    <TableCell className="text-sm">{c.clause}</TableCell>
                    <TableCell className="text-xs">{c.startDate}</TableCell>
                    <TableCell className="text-xs">{c.endDate}</TableCell>
                    <TableCell>{statusBadge(c.status)}</TableCell>
                    <TableCell>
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

      <TabsContent value="rent">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-4">仓库、展铺、办公及场地租赁相关合约。</p>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>合约编号</TableHead>
                  <TableHead>承租方</TableHead>
                  <TableHead>标的说明</TableHead>
                  <TableHead>租金约定</TableHead>
                  <TableHead>生效日期</TableHead>
                  <TableHead>到期日期</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rentContracts.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-mono text-xs">{c.id}</TableCell>
                    <TableCell className="font-medium max-w-[200px]">{c.party}</TableCell>
                    <TableCell>{c.title}</TableCell>
                    <TableCell className="text-sm">{c.clause}</TableCell>
                    <TableCell className="text-xs">{c.startDate}</TableCell>
                    <TableCell className="text-xs">{c.endDate}</TableCell>
                    <TableCell>{statusBadge(c.status)}</TableCell>
                    <TableCell>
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

      <TabsContent value="procurement">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-4">面料、鞋底、包装等采购与供货框架或单笔合约。</p>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>合约编号</TableHead>
                  <TableHead>采购方</TableHead>
                  <TableHead>供货方</TableHead>
                  <TableHead>合约名称</TableHead>
                  <TableHead>结算约定</TableHead>
                  <TableHead>生效日期</TableHead>
                  <TableHead>到期日期</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {procurementContracts.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-mono text-xs">{c.id}</TableCell>
                    <TableCell className="font-medium max-w-[180px]">{c.buyer}</TableCell>
                    <TableCell className="text-sm max-w-[180px]">{c.supplier}</TableCell>
                    <TableCell>{c.title}</TableCell>
                    <TableCell className="text-sm">{c.clause}</TableCell>
                    <TableCell className="text-xs">{c.startDate}</TableCell>
                    <TableCell className="text-xs">{c.endDate}</TableCell>
                    <TableCell>{statusBadge(c.status)}</TableCell>
                    <TableCell>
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

      <TabsContent value="channel">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-4">与银行、清算组织、四方机构等渠道的合作与费率约定。</p>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>合约编号</TableHead>
                  <TableHead>商户/主体</TableHead>
                  <TableHead>渠道机构</TableHead>
                  <TableHead>合作内容</TableHead>
                  <TableHead>费率/条件</TableHead>
                  <TableHead>生效日期</TableHead>
                  <TableHead>到期日期</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {channelContracts.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-mono text-xs">{c.id}</TableCell>
                    <TableCell className="font-medium max-w-[200px]">{c.merchant}</TableCell>
                    <TableCell className="text-sm">{c.channel}</TableCell>
                    <TableCell>{c.title}</TableCell>
                    <TableCell className="text-sm max-w-[240px]">{c.clause}</TableCell>
                    <TableCell className="text-xs">{c.startDate}</TableCell>
                    <TableCell className="text-xs">{c.endDate}</TableCell>
                    <TableCell>{statusBadge(c.status)}</TableCell>
                    <TableCell>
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

      <TabsContent value="agency">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-4">区域经销、品牌代理、管理费与返点等约定。</p>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>合约编号</TableHead>
                  <TableHead>代理商</TableHead>
                  <TableHead>授权品牌/范围</TableHead>
                  <TableHead>合约名称</TableHead>
                  <TableHead>费用/分成</TableHead>
                  <TableHead>生效日期</TableHead>
                  <TableHead>到期日期</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {agencyContracts.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-mono text-xs">{c.id}</TableCell>
                    <TableCell className="font-medium max-w-[200px]">{c.agent}</TableCell>
                    <TableCell className="text-sm">{c.brand}</TableCell>
                    <TableCell>{c.title}</TableCell>
                    <TableCell className="text-sm">{c.clause}</TableCell>
                    <TableCell className="text-xs">{c.startDate}</TableCell>
                    <TableCell className="text-xs">{c.endDate}</TableCell>
                    <TableCell>{statusBadge(c.status)}</TableCell>
                    <TableCell>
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

export default ContractsPage;

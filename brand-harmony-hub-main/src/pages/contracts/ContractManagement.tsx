import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "@/components/ui/sonner";
import { ClipboardList, Plus, Search, Download } from "lucide-react";
import { cn } from "@/lib/utils";

export type ContractStatus = "草稿" | "审批中" | "已生效" | "已到期" | "已终止";

export type ContractRecord = {
  id: string;
  contractNo: string;
  title: string;
  type: string;
  ourParty: string;
  counterparty: string;
  brand: string;
  category: string;
  signedDate: string;
  effectiveFrom: string;
  effectiveTo: string;
  amountDisplay: string;
  currency: string;
  taxIncluded: string;
  taxRate: string;
  settlementTerms: string;
  paymentMethod: string;
  owner: string;
  department: string;
  legalReviewer: string;
  status: ContractStatus;
  archiveNo: string;
  relatedAuthRef: string;
  relatedAgreementId: string;
  renewalClause: string;
  remark: string;
  updatedAt: string;
};

const initialContracts: ContractRecord[] = [
  {
    id: "c1",
    contractNo: "HT-2024-CS-0318",
    title: "2024 年度品牌经销框架合同",
    type: "框架合同",
    ourParty: "群兴商贸（上海）有限公司",
    counterparty: "华东某体育用品有限公司",
    brand: "安踏",
    category: "鞋服经销",
    signedDate: "2024-01-08",
    effectiveFrom: "2024-01-15",
    effectiveTo: "2025-01-14",
    amountDisplay: "¥12,800,000.00",
    currency: "CNY",
    taxIncluded: "含税",
    taxRate: "13%",
    settlementTerms: "月结 45 天",
    paymentMethod: "银行转账",
    owner: "张敏",
    department: "品牌合作部",
    legalReviewer: "法务-周",
    status: "已生效",
    archiveNo: "ARC-2024-0108",
    relatedAuthRef: "TM-AUTH-2024-010",
    relatedAgreementId: "AGR-2024-031",
    renewalClause: "到期前 60 日书面协商",
    remark: "含天猫/京东旗舰店渠道",
    updatedAt: "2024-03-12 10:20",
  },
  {
    id: "c2",
    contractNo: "HT-2024-CS-0295",
    title: "拼多多渠道补充协议",
    type: "补充协议",
    ourParty: "群兴商贸（上海）有限公司",
    counterparty: "某电商运营服务商",
    brand: "特步",
    category: "渠道补充",
    signedDate: "2024-02-20",
    effectiveFrom: "2024-03-01",
    effectiveTo: "2025-02-28",
    amountDisplay: "¥0.00（主合同已约定）",
    currency: "CNY",
    taxIncluded: "—",
    taxRate: "—",
    settlementTerms: "随主合同",
    paymentMethod: "—",
    owner: "李航",
    department: "渠道运营中心",
    legalReviewer: "法务-周",
    status: "已生效",
    archiveNo: "ARC-2024-0220",
    relatedAuthRef: "TM-AUTH-2024-016",
    relatedAgreementId: "AGR-2023-156",
    renewalClause: "与主合同同步",
    remark: "限价与活动报备条款",
    updatedAt: "2024-03-10 16:05",
  },
  {
    id: "c3",
    contractNo: "HT-2024-CS-0277",
    title: "区域专卖联营合同",
    type: "单笔合同",
    ourParty: "群兴商贸（上海）有限公司",
    counterparty: "华南某商贸中心",
    brand: "李宁",
    category: "线下专卖",
    signedDate: "2024-03-01",
    effectiveFrom: "2024-03-15",
    effectiveTo: "2026-03-14",
    amountDisplay: "¥6,500,000.00",
    currency: "CNY",
    taxIncluded: "含税",
    taxRate: "13%",
    settlementTerms: "季结 30 天",
    paymentMethod: "银行承兑",
    owner: "王蕾",
    department: "区域拓展部",
    legalReviewer: "法务-赵",
    status: "审批中",
    archiveNo: "—",
    relatedAuthRef: "TM-AUTH-2024-017",
    relatedAgreementId: "—",
    renewalClause: "优先续签权",
    remark: "待法务终审盖章",
    updatedAt: "2024-03-14 09:40",
  },
  {
    id: "c4",
    contractNo: "HT-2023-CS-0188",
    title: "品牌授权技术服务合同",
    type: "服务合同",
    ourParty: "群兴数字科技有限公司",
    counterparty: "西北某经销联合体",
    brand: "361°",
    category: "技术服务",
    signedDate: "2023-06-10",
    effectiveFrom: "2023-07-01",
    effectiveTo: "2024-06-30",
    amountDisplay: "¥980,000.00",
    currency: "CNY",
    taxIncluded: "含税",
    taxRate: "6%",
    settlementTerms: "按季度支付",
    paymentMethod: "银行转账",
    owner: "赵晨",
    department: "信息技术部",
    legalReviewer: "法务-周",
    status: "已到期",
    archiveNo: "ARC-2023-0610",
    relatedAuthRef: "TM-AUTH-2023-088",
    relatedAgreementId: "AGR-2022-088",
    renewalClause: "已发起续约谈判",
    remark: "数据接口与报表服务",
    updatedAt: "2024-07-01 11:00",
  },
  {
    id: "c5",
    contractNo: "HT-2024-CS-0301",
    title: "仓储物流服务合同",
    type: "单笔合同",
    ourParty: "群兴供应链管理有限公司",
    counterparty: "某第三方物流有限公司",
    brand: "多品牌",
    category: "物流仓储",
    signedDate: "2024-03-05",
    effectiveFrom: "2024-03-10",
    effectiveTo: "2025-03-09",
    amountDisplay: "¥2,100,000.00",
    currency: "CNY",
    taxIncluded: "含税",
    taxRate: "9%",
    settlementTerms: "月结",
    paymentMethod: "银行转账",
    owner: "刘洋",
    department: "供应链部",
    legalReviewer: "法务-赵",
    status: "已生效",
    archiveNo: "ARC-2024-0305",
    relatedAuthRef: "—",
    relatedAgreementId: "—",
    renewalClause: "自动顺延一年（无异议）",
    remark: "华东仓",
    updatedAt: "2024-03-08 14:22",
  },
];

const statusClass: Record<ContractStatus, string> = {
  草稿: "status-badge-info",
  审批中: "status-badge-warning",
  已生效: "status-badge-success",
  已到期: "status-badge-danger",
  已终止: "status-badge-danger",
};

function nextContractNo() {
  const y = new Date().getFullYear();
  const n = String(Date.now()).slice(-6);
  return `HT-${y}-CS-${n}`;
}

export default function ContractManagement() {
  const [rows, setRows] = useState<ContractRecord[]>(initialContracts);
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [open, setOpen] = useState(false);
  const [newContractType, setNewContractType] = useState("框架合同");

  const types = useMemo(() => {
    const s = new Set(rows.map((r) => r.type));
    return Array.from(s);
  }, [rows]);

  const filtered = useMemo(() => {
    const k = keyword.trim().toLowerCase();
    return rows.filter((r) => {
      const matchStatus = statusFilter === "all" || r.status === statusFilter;
      const matchType = typeFilter === "all" || r.type === typeFilter;
      const hay = [
        r.contractNo,
        r.title,
        r.brand,
        r.counterparty,
        r.ourParty,
        r.owner,
        r.relatedAuthRef,
        r.relatedAgreementId,
        r.archiveNo,
        r.remark,
      ]
        .join(" ")
        .toLowerCase();
      const matchK = !k || hay.includes(k);
      return matchStatus && matchType && matchK;
    });
  }, [rows, keyword, statusFilter, typeFilter]);

  const onCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const title = String(fd.get("title") ?? "");
    const type = newContractType;
    const counterparty = String(fd.get("counterparty") ?? "");
    const brand = String(fd.get("brand") ?? "");
    const category = String(fd.get("category") ?? "");
    const effectiveFrom = String(fd.get("effectiveFrom") ?? "");
    const effectiveTo = String(fd.get("effectiveTo") ?? "");
    const amountDisplay = String(fd.get("amountDisplay") ?? "");
    const owner = String(fd.get("owner") ?? "");
    const department = String(fd.get("department") ?? "");
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    const updatedAt = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;

    const newRow: ContractRecord = {
      id: `c-${Date.now()}`,
      contractNo: nextContractNo(),
      title,
      type,
      ourParty: "群兴商贸（上海）有限公司",
      counterparty,
      brand,
      category,
      signedDate: effectiveFrom || updatedAt.slice(0, 10),
      effectiveFrom,
      effectiveTo,
      amountDisplay: amountDisplay || "¥0.00",
      currency: "CNY",
      taxIncluded: String(fd.get("taxIncluded") ?? "含税"),
      taxRate: String(fd.get("taxRate") ?? "13%"),
      settlementTerms: String(fd.get("settlementTerms") ?? ""),
      paymentMethod: String(fd.get("paymentMethod") ?? "银行转账"),
      owner,
      department,
      legalReviewer: String(fd.get("legalReviewer") ?? ""),
      status: "草稿",
      archiveNo: "—",
      relatedAuthRef: String(fd.get("relatedAuthRef") ?? "") || "—",
      relatedAgreementId: String(fd.get("relatedAgreementId") ?? "") || "—",
      renewalClause: String(fd.get("renewalClause") ?? ""),
      remark: String(fd.get("remark") ?? ""),
      updatedAt,
    };

    setRows((prev) => [newRow, ...prev]);
    toast.success("合同已保存为草稿", { description: `编号 ${newRow.contractNo}，可继续完善并提交审批。` });
    setOpen(false);
    e.currentTarget.reset();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-header">合同管理</h1>
        <p className="page-description">
          合同台账：支持按编号、品牌、相对方、关联授权等查询；列表展示金额、期限、结算、法务与归档等完整字段（演示数据）。
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="stat-card">
          <div className="flex items-center gap-3">
            <ClipboardList className="h-8 w-8 text-primary opacity-90" />
            <div>
              <p className="text-2xl font-bold">{rows.length}</p>
              <p className="text-xs text-muted-foreground">合同总数</p>
            </div>
          </div>
        </Card>
        <Card className="stat-card">
          <div>
            <p className="text-2xl font-bold">{rows.filter((r) => r.status === "已生效").length}</p>
            <p className="text-xs text-muted-foreground">已生效</p>
          </div>
        </Card>
        <Card className="stat-card">
          <div>
            <p className="text-2xl font-bold">{rows.filter((r) => r.status === "审批中").length}</p>
            <p className="text-xs text-muted-foreground">审批中</p>
          </div>
        </Card>
        <Card className="stat-card">
          <div>
            <p className="text-2xl font-bold">{filtered.length}</p>
            <p className="text-xs text-muted-foreground">当前查询结果</p>
          </div>
        </Card>
      </div>

      <Card className="p-4 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3 lg:items-end lg:justify-between">
          <div className="flex flex-col sm:flex-row flex-1 gap-3 flex-wrap">
            <div className="relative flex-1 min-w-[200px] max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="编号、标题、品牌、相对方、经办人、授权/协议编号、备注…"
                className="pl-9"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="状态" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部状态</SelectItem>
                <SelectItem value="草稿">草稿</SelectItem>
                <SelectItem value="审批中">审批中</SelectItem>
                <SelectItem value="已生效">已生效</SelectItem>
                <SelectItem value="已到期">已到期</SelectItem>
                <SelectItem value="已终止">已终止</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="类型" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部类型</SelectItem>
                {types.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-2 shrink-0">
            <Button variant="outline" type="button">
              <Download className="h-4 w-4 mr-2" />
              导出
            </Button>
            <Button type="button" onClick={() => setOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              新增合同
            </Button>
          </div>
        </div>
      </Card>

      <Card className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="whitespace-nowrap min-w-[120px]">合同编号</TableHead>
              <TableHead className="whitespace-nowrap min-w-[180px]">合同名称</TableHead>
              <TableHead className="whitespace-nowrap">类型</TableHead>
              <TableHead className="whitespace-nowrap min-w-[160px]">甲方</TableHead>
              <TableHead className="whitespace-nowrap min-w-[160px]">乙方</TableHead>
              <TableHead className="whitespace-nowrap">品牌</TableHead>
              <TableHead className="whitespace-nowrap">业务类目</TableHead>
              <TableHead className="whitespace-nowrap">签订日</TableHead>
              <TableHead className="whitespace-nowrap">生效起</TableHead>
              <TableHead className="whitespace-nowrap">生效止</TableHead>
              <TableHead className="whitespace-nowrap min-w-[120px]">合同金额</TableHead>
              <TableHead className="whitespace-nowrap">币种</TableHead>
              <TableHead className="whitespace-nowrap">含税</TableHead>
              <TableHead className="whitespace-nowrap">税率</TableHead>
              <TableHead className="whitespace-nowrap min-w-[100px]">结算条件</TableHead>
              <TableHead className="whitespace-nowrap">付款方式</TableHead>
              <TableHead className="whitespace-nowrap">经办人</TableHead>
              <TableHead className="whitespace-nowrap min-w-[100px]">经办部门</TableHead>
              <TableHead className="whitespace-nowrap">法务复核</TableHead>
              <TableHead className="whitespace-nowrap">状态</TableHead>
              <TableHead className="whitespace-nowrap min-w-[100px]">归档号</TableHead>
              <TableHead className="whitespace-nowrap min-w-[120px]">关联授权</TableHead>
              <TableHead className="whitespace-nowrap min-w-[120px]">关联协议</TableHead>
              <TableHead className="whitespace-nowrap min-w-[140px]">续约/解除条款摘要</TableHead>
              <TableHead className="whitespace-nowrap min-w-[160px]">备注</TableHead>
              <TableHead className="whitespace-nowrap">最后更新</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-mono text-sm">{r.contractNo}</TableCell>
                <TableCell className="font-medium max-w-[220px]">{r.title}</TableCell>
                <TableCell>
                  <Badge variant="outline">{r.type}</Badge>
                </TableCell>
                <TableCell className="text-sm max-w-[200px]">{r.ourParty}</TableCell>
                <TableCell className="text-sm max-w-[200px]">{r.counterparty}</TableCell>
                <TableCell>{r.brand}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{r.category}</TableCell>
                <TableCell className="text-sm whitespace-nowrap">{r.signedDate}</TableCell>
                <TableCell className="text-sm whitespace-nowrap">{r.effectiveFrom}</TableCell>
                <TableCell className="text-sm whitespace-nowrap">{r.effectiveTo}</TableCell>
                <TableCell className="font-medium whitespace-nowrap">{r.amountDisplay}</TableCell>
                <TableCell className="text-sm">{r.currency}</TableCell>
                <TableCell className="text-sm">{r.taxIncluded}</TableCell>
                <TableCell className="text-sm">{r.taxRate}</TableCell>
                <TableCell className="text-sm max-w-[140px]">{r.settlementTerms}</TableCell>
                <TableCell className="text-sm">{r.paymentMethod}</TableCell>
                <TableCell>{r.owner}</TableCell>
                <TableCell className="text-sm">{r.department}</TableCell>
                <TableCell className="text-sm">{r.legalReviewer}</TableCell>
                <TableCell>
                  <span className={statusClass[r.status]}>{r.status}</span>
                </TableCell>
                <TableCell className="font-mono text-xs">{r.archiveNo}</TableCell>
                <TableCell className="font-mono text-xs">{r.relatedAuthRef}</TableCell>
                <TableCell className="font-mono text-xs">{r.relatedAgreementId}</TableCell>
                <TableCell className="text-sm max-w-[200px]">{r.renewalClause}</TableCell>
                <TableCell className="text-sm text-muted-foreground max-w-[220px]">{r.remark}</TableCell>
                <TableCell className="text-sm text-muted-foreground whitespace-nowrap">{r.updatedAt}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-12 text-sm">无匹配合同，请调整查询条件。</p>
        )}
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto max-w-2xl">
          <DialogHeader>
            <DialogTitle>新增合同</DialogTitle>
          </DialogHeader>
          <form onSubmit={onCreate} className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="title">合同名称</Label>
              <Input id="title" name="title" placeholder="如：2026 年度经销框架合同" required />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="contractType">合同类型</Label>
                <select
                  id="contractType"
                  value={newContractType}
                  onChange={(e) => setNewContractType(e.target.value)}
                  required
                  className={cn(
                    "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  )}
                >
                  <option value="框架合同">框架合同</option>
                  <option value="单笔合同">单笔合同</option>
                  <option value="补充协议">补充协议</option>
                  <option value="服务合同">服务合同</option>
                </select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="category">业务类目</Label>
                <Input id="category" name="category" placeholder="如：鞋服经销" required />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="brand">品牌</Label>
                <Input id="brand" name="brand" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="counterparty">乙方（相对方）</Label>
                <Input id="counterparty" name="counterparty" required />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="effectiveFrom">生效开始</Label>
                <Input id="effectiveFrom" name="effectiveFrom" type="date" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="effectiveTo">生效结束</Label>
                <Input id="effectiveTo" name="effectiveTo" type="date" required />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="amountDisplay">合同金额（展示）</Label>
                <Input id="amountDisplay" name="amountDisplay" placeholder="如：¥1,000,000.00" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="taxRate">税率</Label>
                <Input id="taxRate" name="taxRate" placeholder="13%" defaultValue="13%" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="taxIncluded">含税说明</Label>
                <Input id="taxIncluded" name="taxIncluded" defaultValue="含税" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="paymentMethod">付款方式</Label>
                <Input id="paymentMethod" name="paymentMethod" defaultValue="银行转账" />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="settlementTerms">结算条件</Label>
              <Input id="settlementTerms" name="settlementTerms" placeholder="如：月结 45 天" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="owner">经办人</Label>
                <Input id="owner" name="owner" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="department">经办部门</Label>
                <Input id="department" name="department" required />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="legalReviewer">法务复核人</Label>
              <Input id="legalReviewer" name="legalReviewer" placeholder="可选" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="relatedAuthRef">关联授权申请编号</Label>
                <Input id="relatedAuthRef" name="relatedAuthRef" placeholder="TM-AUTH-…" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="relatedAgreementId">关联授权协议编号</Label>
                <Input id="relatedAgreementId" name="relatedAgreementId" placeholder="AGR-…" />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="renewalClause">续约/解除条款摘要</Label>
              <Input id="renewalClause" name="renewalClause" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="remark">备注</Label>
              <Textarea id="remark" name="remark" rows={2} />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                取消
              </Button>
              <Button type="submit">保存为草稿</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

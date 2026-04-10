import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Eye, Edit } from "lucide-react";

type BrandLevel = "S" | "A" | "B" | "C";
type ContractUiStatus = "valid" | "expiring" | "expired";

interface BrandRecord {
  id: string;
  name: string;
  company: string;
  code: string;
  category: string;
  level: BrandLevel;
  /** 入驻日期 ISO */
  enrolledAt: string;
  /** 合同到期日 ISO */
  contractEnd: string;
  products: number;
  /** 合作状态 */
  coopStatus: "active" | "inactive";
}

const ALL_CATEGORIES = ["运动休闲", "跑步装备", "户外鞋服", "童装鞋服", "商务鞋服", "潮流鞋服"] as const;

const brandsData: BrandRecord[] = [
  { id: "1", name: "安踏", company: "安踏体育用品有限公司", code: "91350500705XXXXXX", category: "运动休闲", level: "S", enrolledAt: "2021-06-18", contractEnd: "2027-06-17", products: 156, coopStatus: "active" },
  { id: "2", name: "李宁", company: "李宁体育", code: "91110108MA01XXXXX", category: "运动休闲", level: "S", enrolledAt: "2022-01-10", contractEnd: "2026-08-30", products: 89, coopStatus: "active" },
  { id: "3", name: "特步", company: "特步体育", code: "91350200MA2XXXXXX", category: "跑步装备", level: "A", enrolledAt: "2020-03-05", contractEnd: "2026-12-31", products: 67, coopStatus: "active" },
  { id: "4", name: "361°", company: "三六一度体育", code: "91350581MA3XXXXXX", category: "跑步装备", level: "A", enrolledAt: "2020-08-22", contractEnd: "2026-05-20", products: 234, coopStatus: "active" },
  { id: "5", name: "匹克", company: "匹克体育", code: "91350500706XXXXXX", category: "户外鞋服", level: "B", enrolledAt: "2021-11-01", contractEnd: "2025-11-01", products: 45, coopStatus: "inactive" },
  { id: "6", name: "鸿星尔克", company: "鸿星尔克实业", code: "91350200MA2YXXXXX", category: "潮流鞋服", level: "A", enrolledAt: "2019-04-12", contractEnd: "2027-01-15", products: 112, coopStatus: "active" },
  { id: "7", name: "骆驼", company: "骆驼户外", code: "91440101MA5XXXXXX", category: "户外鞋服", level: "S", enrolledAt: "2021-09-01", contractEnd: "2026-06-15", products: 520, coopStatus: "active" },
  { id: "8", name: "森马鞋服", company: "森马服饰", code: "91330301MA2XXXXXX", category: "童装鞋服", level: "B", enrolledAt: "2023-02-14", contractEnd: "2026-04-25", products: 38, coopStatus: "active" },
  { id: "9", name: "奥康", company: "奥康鞋业", code: "91330324MA2XXXXXX", category: "商务鞋服", level: "B", enrolledAt: "2022-07-20", contractEnd: "2026-07-01", products: 96, coopStatus: "active" },
  { id: "10", name: "红蜻蜓", company: "红蜻蜓集团", code: "91330302MA2XXXXXX", category: "商务鞋服", level: "A", enrolledAt: "2021-03-08", contractEnd: "2025-03-07", products: 201, coopStatus: "active" },
  { id: "11", name: "回力", company: "回力鞋业", code: "91310109MA1XXXXXX", category: "潮流鞋服", level: "C", enrolledAt: "2025-11-01", contractEnd: "2027-11-01", products: 12, coopStatus: "active" },
  { id: "12", name: "乔丹体育", company: "乔丹体育", code: "91350582MA3XXXXXX", category: "运动休闲", level: "C", enrolledAt: "2024-06-01", contractEnd: "2026-03-10", products: 28, coopStatus: "active" },
  { id: "13", name: "停产品牌示例", company: "某鞋服商贸", code: "91440300MA5GXXXXX", category: "跑步装备", level: "B", enrolledAt: "2018-05-20", contractEnd: "2024-05-19", products: 5, coopStatus: "inactive" },
];

function contractStatus(endIso: string): ContractUiStatus {
  const end = new Date(endIso);
  const now = new Date();
  end.setHours(23, 59, 59, 999);
  if (end < now) return "expired";
  const msLeft = end.getTime() - now.getTime();
  const daysLeft = msLeft / (1000 * 60 * 60 * 24);
  if (daysLeft <= 90) return "expiring";
  return "valid";
}

function contractStatusLabel(s: ContractUiStatus) {
  if (s === "valid") return "有效";
  if (s === "expiring") return "即将到期";
  return "已过期";
}

function contractStatusClass(s: ContractUiStatus) {
  if (s === "valid") return "status-badge-success";
  if (s === "expiring") return "status-badge-warning";
  return "status-badge-danger";
}

/** 入驻时间筛选：全部 / 近3个月 / 近1年 / 一年以上 */
function matchEnrolled(enrolledAt: string, filter: string): boolean {
  const enroll = new Date(enrolledAt);
  const now = new Date();
  if (filter === "all") return true;
  const d90 = new Date(now);
  d90.setDate(d90.getDate() - 90);
  const d365 = new Date(now);
  d365.setDate(d365.getDate() - 365);
  if (filter === "3m") return enroll >= d90;
  if (filter === "1y") return enroll >= d365;
  if (filter === "older") return enroll < d365;
  return true;
}

export default function BrandInfo() {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [level, setLevel] = useState<string>("all");
  const [enrolledFilter, setEnrolledFilter] = useState<string>("all");
  const [contractFilter, setContractFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    const k = keyword.trim().toLowerCase();
    return brandsData.filter((b) => {
      if (category !== "all" && b.category !== category) return false;
      if (level !== "all" && b.level !== level) return false;
      if (!matchEnrolled(b.enrolledAt, enrolledFilter)) return false;
      const cs = contractStatus(b.contractEnd);
      if (contractFilter !== "all" && cs !== contractFilter) return false;
      if (k) {
        const hay = `${b.name} ${b.company} ${b.code}`.toLowerCase();
        if (!hay.includes(k)) return false;
      }
      return true;
    });
  }, [keyword, category, level, enrolledFilter, contractFilter]);

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit" });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-header">品牌基础信息库</h1>
        <p className="page-description">
          展示全部已入驻品牌档案；支持按类目、等级、入驻时间、合同状态筛选。
        </p>
      </div>

      <Card className="p-4 space-y-4">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="搜索品牌名称、公司名称、统一社会信用代码…"
            className="pl-9"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">类目</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue placeholder="全部类目" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部类目</SelectItem>
                {ALL_CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">品牌等级</Label>
            <Select value={level} onValueChange={setLevel}>
              <SelectTrigger>
                <SelectValue placeholder="全部等级" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部等级</SelectItem>
                <SelectItem value="S">S</SelectItem>
                <SelectItem value="A">A</SelectItem>
                <SelectItem value="B">B</SelectItem>
                <SelectItem value="C">C</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">入驻时间</Label>
            <Select value={enrolledFilter} onValueChange={setEnrolledFilter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">不限</SelectItem>
                <SelectItem value="3m">近3个月入驻</SelectItem>
                <SelectItem value="1y">近1年入驻</SelectItem>
                <SelectItem value="older">1年以上（更早入驻）</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">合同状态</Label>
            <Select value={contractFilter} onValueChange={setContractFilter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">不限</SelectItem>
                <SelectItem value="valid">有效</SelectItem>
                <SelectItem value="expiring">即将到期（90天内）</SelectItem>
                <SelectItem value="expired">已过期</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-4">
          <p className="text-sm text-muted-foreground">
            共 <span className="font-medium text-foreground">{filtered.length}</span> / {brandsData.length} 个品牌
          </p>
          <Button variant="outline" type="button" size="sm">
            导出数据
          </Button>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="whitespace-nowrap">品牌名称</TableHead>
                <TableHead className="whitespace-nowrap min-w-[140px]">所属公司</TableHead>
                <TableHead className="whitespace-nowrap">类目</TableHead>
                <TableHead className="whitespace-nowrap">等级</TableHead>
                <TableHead className="whitespace-nowrap">入驻时间</TableHead>
                <TableHead className="whitespace-nowrap">合同到期</TableHead>
                <TableHead className="whitespace-nowrap">合同状态</TableHead>
                <TableHead className="whitespace-nowrap">在线SPU</TableHead>
                <TableHead className="whitespace-nowrap">合作状态</TableHead>
                <TableHead className="whitespace-nowrap text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={10} className="text-center text-muted-foreground py-12">
                    无匹配品牌，请调整筛选条件
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((b) => {
                  const cs = contractStatus(b.contractEnd);
                  return (
                    <TableRow key={b.id}>
                      <TableCell className="font-medium whitespace-nowrap">{b.name}</TableCell>
                      <TableCell className="text-sm max-w-[200px] truncate" title={b.company}>
                        {b.company}
                      </TableCell>
                      <TableCell className="whitespace-nowrap">{b.category}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{b.level} 级</Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground whitespace-nowrap tabular-nums">
                        {formatDate(b.enrolledAt)}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground whitespace-nowrap tabular-nums">
                        {formatDate(b.contractEnd)}
                      </TableCell>
                      <TableCell>
                        <span className={contractStatusClass(cs)}>{contractStatusLabel(cs)}</span>
                      </TableCell>
                      <TableCell className="tabular-nums">{b.products}</TableCell>
                      <TableCell>
                        <span className={b.coopStatus === "active" ? "status-badge-success" : "status-badge-neutral"}>
                          {b.coopStatus === "active" ? "合作中" : "已停用"}
                        </span>
                      </TableCell>
                      <TableCell className="text-right whitespace-nowrap">
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="sm" type="button" aria-label="查看">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" type="button" aria-label="编辑">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}

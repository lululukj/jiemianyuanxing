import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Edit, ArrowUpDown, Scale } from "lucide-react";

const levelColors: Record<string, string> = {
  S: "status-badge-info",
  A: "status-badge-success",
  B: "status-badge-warning",
  C: "status-badge-neutral",
};

const gradingStandards = [
  {
    level: "S",
    levelLabel: "战略合作",
    sales: "近12个月平台年销售额 ≥ ¥1 亿",
    brandIndex: "品牌综合指数 ≥ 90",
    ranking: "所在主营类目行业排名前 10%",
    deposit: "¥50 万",
    serviceFee: "0.8%（按成交额计）",
    resources: "首页焦点位、类目顶通、大促主会场坑位、搜索加权、数据驾驶舱",
  },
  {
    level: "A",
    levelLabel: "核心品牌",
    sales: "近12个月平台年销售额 ≥ ¥5000 万",
    brandIndex: "品牌综合指数 ≥ 80",
    ranking: "所在主营类目行业排名前 30%",
    deposit: "¥30 万",
    serviceFee: "1.2%",
    resources: "类目精选、频道推荐位、活动分会场、基础数据报表",
  },
  {
    level: "B",
    levelLabel: "成长品牌",
    sales: "近12个月平台年销售额 ≥ ¥2000 万",
    brandIndex: "品牌综合指数 ≥ 65",
    ranking: "所在主营类目行业排名前 60%",
    deposit: "¥15 万",
    serviceFee: "1.8%",
    resources: "列表加权、主题活动报名、标准运营工具包",
  },
  {
    level: "C",
    levelLabel: "观察期",
    sales: "近12个月平台年销售额 < ¥2000 万，或新入驻未满 12 个月",
    brandIndex: "品牌综合指数 < 65（新品牌按试运营规则单独评估）",
    ranking: "未进入类目前 60% 或 数据样本不足",
    deposit: "¥5 万",
    serviceFee: "2.5%",
    resources: "基础曝光、合规与培训支持，升级达标后可解锁更多资源",
  },
];

type BrandLevel = "S" | "A" | "B" | "C";

interface BrandGradeRow {
  name: string;
  level: BrandLevel;
  /** 近12个月平台年销售额（展示） */
  sales12m: string;
  /** 品牌综合指数，与分级标准中阈值对应 */
  brandIndex: number;
  /** 主营类目行业排名（展示） */
  industryRank: string;
  category: string;
}

/** 列表数据与《分级标准》维度一致，保证金/技术服务费/资源位按当前等级自标准表带出 */
const brands: BrandGradeRow[] = [
  { name: "安踏", level: "S", sales12m: "¥2.30亿", brandIndex: 95, industryRank: "前 8%", category: "运动休闲" },
  { name: "李宁", level: "S", sales12m: "¥1.80亿", brandIndex: 92, industryRank: "前 12%", category: "运动休闲" },
  { name: "特步", level: "A", sales12m: "¥1.20亿", brandIndex: 85, industryRank: "前 25%", category: "跑步装备" },
  { name: "361°", level: "A", sales12m: "¥0.98亿", brandIndex: 82, industryRank: "前 28%", category: "跑步装备" },
  { name: "匹克", level: "B", sales12m: "¥0.56亿", brandIndex: 72, industryRank: "前 55%", category: "户外鞋服" },
  { name: "鸿星尔克", level: "B", sales12m: "¥0.42亿", brandIndex: 68, industryRank: "前 58%", category: "潮流鞋服" },
  { name: "鞋服新锐示例", level: "C", sales12m: "¥0.08亿", brandIndex: 58, industryRank: "未进前 60%", category: "童装鞋服" },
];

function standardForLevel(level: string) {
  return gradingStandards.find((s) => s.level === level) ?? gradingStandards[3];
}

export default function Grading() {
  const [standardOpen, setStandardOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="page-header">品牌分级定档</h1>
          <p className="page-description">
            按平台分级标准管理品牌：近12月销售额、品牌综合指数、类目行业排名与档位联动；保证金、技术服务费与资源位随等级执行。
          </p>
        </div>
        <Button type="button" variant="outline" className="shrink-0 gap-2" onClick={() => setStandardOpen(true)}>
          <Scale className="h-4 w-4" />
          分级标准
        </Button>
      </div>

      <Dialog open={standardOpen} onOpenChange={setStandardOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col gap-0 overflow-hidden p-0 sm:max-w-4xl">
          <DialogHeader className="shrink-0 px-6 pt-6 pb-2 text-left">
            <DialogTitle>品牌分级标准（S / A / B / C）</DialogTitle>
            <DialogDescription>
              以下为平台统一口径：准入指标、保证金、技术服务费与资源位权限。实际执行以合同及当期政策为准。
            </DialogDescription>
          </DialogHeader>
          <div className="max-h-[calc(90vh-11rem)] overflow-y-auto overscroll-contain px-6 [scrollbar-gutter:stable]">
            <div className="pb-4">
              <div className="rounded-md border overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="w-12">级别</TableHead>
                      <TableHead>准入标准</TableHead>
                      <TableHead className="w-[88px]">保证金</TableHead>
                      <TableHead className="w-[100px]">技术服务费</TableHead>
                      <TableHead>资源位权限（摘要）</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {gradingStandards.map((row) => (
                      <TableRow key={row.level}>
                        <TableCell className="align-top font-semibold">
                          <span className={levelColors[row.level]}>{row.level}</span>
                          <span className="block text-xs font-normal text-muted-foreground mt-0.5">{row.levelLabel}</span>
                        </TableCell>
                        <TableCell className="align-top text-sm">
                          <ul className="list-disc pl-4 space-y-1 text-muted-foreground">
                            <li>
                              <span className="text-foreground">年销售额：</span>
                              {row.sales}
                            </li>
                            <li>
                              <span className="text-foreground">品牌指数：</span>
                              {row.brandIndex}
                            </li>
                            <li>
                              <span className="text-foreground">行业排名：</span>
                              {row.ranking}
                            </li>
                          </ul>
                        </TableCell>
                        <TableCell className="align-top text-sm whitespace-nowrap">{row.deposit}</TableCell>
                        <TableCell className="align-top text-sm whitespace-nowrap">{row.serviceFee}</TableCell>
                        <TableCell className="align-top text-sm text-muted-foreground">{row.resources}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <Separator className="my-5" />

              <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-sm">
                <p className="font-medium text-foreground mb-2">自动顶级标准说明</p>
                <p className="text-muted-foreground leading-relaxed">
                  系统按<strong className="text-foreground font-medium">季度</strong>滚动计算品牌近12个月销售额、品牌综合指数与类目行业排名。
                  当三项指标<strong className="text-foreground font-medium">同时达到更高级别阈值</strong>，且<strong className="text-foreground font-medium">连续两个完整季度</strong>保持达标、无重大合规与舆情风险时，
                  将<strong className="text-foreground font-medium">自动上调一级</strong>（最高为 S）。若任一核心指标连续两个季度低于当前级别要求，则触发复核并可能<strong className="text-foreground font-medium">自动下调或进入观察流程</strong>；
                  新入驻品牌首年默认进入 C 档观察，满足条件后可按规则晋升。人工复核与申诉通道并行开放。
                </p>
              </div>
            </div>
          </div>
          <div className="shrink-0 border-t px-6 py-4 flex justify-end">
            <Button type="button" variant="secondary" onClick={() => setStandardOpen(false)}>
              关闭
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {gradingStandards.map((s) => {
          const count = brands.filter((b) => b.level === s.level).length;
          const colorMap: Record<string, string> = {
            S: "bg-primary/10 text-primary",
            A: "bg-success/10 text-success",
            B: "bg-warning/10 text-warning",
            C: "bg-muted text-muted-foreground",
          };
          return (
            <Card key={s.level} className="stat-card">
              <div className="flex items-center gap-3">
                <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${colorMap[s.level]}`}>
                  <span className="text-xl font-bold">{s.level}</span>
                </div>
                <div className="min-w-0">
                  <p className="text-2xl font-bold text-foreground">{count}</p>
                  <p className="text-xs text-muted-foreground truncate" title={s.levelLabel}>
                    {s.levelLabel}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="whitespace-nowrap">品牌名称</TableHead>
                <TableHead className="whitespace-nowrap">
                  <div className="flex items-center gap-1">
                    当前等级 <ArrowUpDown className="h-3 w-3" />
                  </div>
                </TableHead>
                <TableHead className="whitespace-nowrap">主营类目</TableHead>
                <TableHead className="whitespace-nowrap">近12月销售额</TableHead>
                <TableHead className="whitespace-nowrap">品牌综合指数</TableHead>
                <TableHead className="whitespace-nowrap min-w-[120px]">类目行业排名</TableHead>
                <TableHead className="whitespace-nowrap">保证金</TableHead>
                <TableHead className="whitespace-nowrap">技术服务费</TableHead>
                <TableHead className="min-w-[200px]">资源位权限（按等级）</TableHead>
                <TableHead className="whitespace-nowrap">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {brands.map((b) => {
                const std = standardForLevel(b.level);
                return (
                  <TableRow key={b.name}>
                    <TableCell className="font-medium whitespace-nowrap">{b.name}</TableCell>
                    <TableCell className="whitespace-nowrap">
                      <span className={levelColors[b.level]}>{b.level} 档 · {std.levelLabel}</span>
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-muted-foreground">{b.category}</TableCell>
                    <TableCell className="whitespace-nowrap">{b.sales12m}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 min-w-[100px]">
                        <Progress value={b.brandIndex} className="w-16 h-2" />
                        <span className="text-sm tabular-nums">{b.brandIndex}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{b.industryRank}</TableCell>
                    <TableCell className="whitespace-nowrap text-sm">{std.deposit}</TableCell>
                    <TableCell className="whitespace-nowrap text-sm">{std.serviceFee}</TableCell>
                    <TableCell className="max-w-[280px]">
                      <span className="line-clamp-2 text-xs text-muted-foreground leading-snug" title={std.resources}>
                        {std.resources}
                      </span>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4 mr-1" />
                        调整
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}

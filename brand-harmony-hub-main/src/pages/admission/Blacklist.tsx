import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { toast } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";
import { AlertTriangle, Shield, Ban, RefreshCw, Plus, Pencil, SlidersHorizontal, ChevronDown } from "lucide-react";

/** 黑名单行：必须关联一条风险触发条件（ruleId） */
interface BlacklistEntry {
  brand: string;
  ruleId: string;
  /** 个案说明（在触发条件基础上的具体情形） */
  caseNote: string;
  source: string;
  addedDate: string;
}

/** 风险扫描命中行：与触发条件一一对应 */
interface RiskHitEntry {
  brand: string;
  ruleId: string;
  suggestion: string;
  hitAt: string;
}

const blacklistSeed: BlacklistEntry[] = [
  {
    brand: "某鞋服商贸",
    ruleId: "r2",
    caseNote: "商标处于异议程序中，且存在历史侵权投诉记录。",
    source: "法务 / 品牌治理",
    addedDate: "2024-02-15",
  },
  {
    brand: "区域鞋服A",
    ruleId: "r2",
    caseNote: "注册商标被提起无效宣告，权属稳定性不足。",
    source: "品牌准入复核",
    addedDate: "2024-01-20",
  },
  {
    brand: "YY鞋服",
    ruleId: "r1",
    caseNote: "近 36 个月内存在已生效的市监行政处罚。",
    source: "市监公开数据对接",
    addedDate: "2023-12-10",
  },
];

const riskScanSeed: RiskHitEntry[] = [
  {
    brand: "新入驻鞋服品牌A",
    ruleId: "r4",
    suggestion: "要求限期提交经营异常移出证明并完成线上复核。",
    hitAt: "2024-03-14 16:20",
  },
  {
    brand: "新入驻鞋服品牌B",
    ruleId: "r2",
    suggestion: "暂缓入驻流程，待商标状态恢复稳定或补充权属证明。",
    hitAt: "2024-03-14 15:30",
  },
  {
    brand: "合作鞋服品牌C",
    ruleId: "r5",
    suggestion: "纳入观察清单，季度复盘治理结构，暂维持合作。",
    hitAt: "2024-03-14 11:00",
  },
];

function resolveRule(rules: RiskTriggerRule[], ruleId: string) {
  return rules.find((r) => r.id === ruleId);
}

export type RiskLevel = "高" | "中" | "低";

export interface RiskTriggerRule {
  id: string;
  /** 触发条件名称（展示与匹配关键词） */
  name: string;
  /** 补充说明：数据来源、判定口径等 */
  description: string;
  /** 命中后默认风险等级 */
  defaultLevel: RiskLevel;
  /** 是否参与自动扫描 */
  enabled: boolean;
}

const defaultRiskRules: RiskTriggerRule[] = [
  {
    id: "r1",
    name: "近3年内被行政处罚",
    description: "对接市监等公开数据，存在生效行政处罚记录且处罚日期在近36个月内。",
    defaultLevel: "高",
    enabled: true,
  },
  {
    id: "r2",
    name: "商标处于无效/撤销/异议中等非稳定状态",
    description: "国家知识产权局商标状态为无效、撤销、异议中或已失效，影响品牌权属稳定性。",
    defaultLevel: "高",
    enabled: true,
  },
  {
    id: "r3",
    name: "被列入失信被执行人名单",
    description: "中国执行信息公开网等渠道查询到企业及法定代表人失信记录。",
    defaultLevel: "高",
    enabled: true,
  },
  {
    id: "r4",
    name: "经营异常名录未移出",
    description: "国家企业信用信息公示系统显示列入经营异常且未在规定期限移出。",
    defaultLevel: "中",
    enabled: true,
  },
  {
    id: "r5",
    name: "法人/负责人近2年变更超过3次",
    description: "工商登记变更记录统计，用于识别治理不稳定风险。",
    defaultLevel: "低",
    enabled: true,
  },
  {
    id: "r6",
    name: "近12个月质检或抽检不合格通报",
    description: "国家或省级通报、平台抽检不合格且未完成整改闭环。",
    defaultLevel: "中",
    enabled: false,
  },
];

function levelBadgeClass(level: RiskLevel) {
  if (level === "高") return "status-badge-danger";
  if (level === "中") return "status-badge-warning";
  return "status-badge-neutral";
}

function newRuleId() {
  return `r_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export default function Blacklist() {
  const [rules, setRules] = useState<RiskTriggerRule[]>(defaultRiskRules);
  const [ruleDialogOpen, setRuleDialogOpen] = useState(false);
  const [editingRule, setEditingRule] = useState<RiskTriggerRule | null>(null);
  const [formName, setFormName] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formLevel, setFormLevel] = useState<RiskLevel>("中");
  const [riskConfigOpen, setRiskConfigOpen] = useState(false);

  const enabledCount = useMemo(() => rules.filter((r) => r.enabled).length, [rules]);

  const openCreate = () => {
    setEditingRule(null);
    setFormName("");
    setFormDescription("");
    setFormLevel("中");
    setRiskConfigOpen(true);
    setRuleDialogOpen(true);
  };

  const openEdit = (rule: RiskTriggerRule) => {
    setEditingRule(rule);
    setFormName(rule.name);
    setFormDescription(rule.description);
    setFormLevel(rule.defaultLevel);
    setRuleDialogOpen(true);
  };

  const saveRule = () => {
    const name = formName.trim();
    if (!name) {
      toast.error("请填写触发条件名称");
      return;
    }
    if (editingRule) {
      setRules((prev) =>
        prev.map((r) =>
          r.id === editingRule.id
            ? { ...r, name, description: formDescription.trim(), defaultLevel: formLevel }
            : r,
        ),
      );
      toast.success("规则已更新");
    } else {
      setRules((prev) => [
        ...prev,
        {
          id: newRuleId(),
          name,
          description: formDescription.trim(),
          defaultLevel: formLevel,
          enabled: true,
        },
      ]);
      toast.success("规则已添加");
    }
    setRuleDialogOpen(false);
  };

  const toggleRule = (id: string, enabled: boolean) => {
    setRules((prev) => prev.map((r) => (r.id === id ? { ...r, enabled } : r)));
    toast.success(enabled ? "规则已启用" : "规则已禁用");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="page-header">黑名单与风险扫描</h1>
          <p className="page-description">
            维护品牌黑名单，并按可配置的触发条件自动扫描潜在风险；仅<strong className="font-medium text-foreground">已启用</strong>
            的规则参与扫描。
          </p>
        </div>
        <Button type="button" variant="outline" className="shrink-0 gap-2" onClick={openCreate}>
          <SlidersHorizontal className="h-4 w-4" />
          新增风险规则
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="stat-card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-destructive/10 flex items-center justify-center">
              <Ban className="h-5 w-5 text-destructive" />
            </div>
            <div>
              <p className="text-2xl font-bold">{blacklistSeed.length}</p>
              <p className="text-xs text-muted-foreground">黑名单品牌</p>
            </div>
          </div>
        </Card>
        <Card className="stat-card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-warning/10 flex items-center justify-center">
              <AlertTriangle className="h-5 w-5 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold">{riskScanSeed.length}</p>
              <p className="text-xs text-muted-foreground">风险预警</p>
            </div>
          </div>
        </Card>
        <Card className="stat-card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
              <Shield className="h-5 w-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold">98.5%</p>
              <p className="text-xs text-muted-foreground">品牌安全率</p>
            </div>
          </div>
        </Card>
      </div>

      <Collapsible open={riskConfigOpen} onOpenChange={setRiskConfigOpen}>
        <Card className="border-border/80">
          <div className="flex flex-col gap-3 border-b px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <CollapsibleTrigger asChild>
              <button
                type="button"
                className="flex flex-1 items-start gap-3 rounded-lg text-left outline-none ring-offset-background transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring -m-1 p-1 sm:items-center"
              >
                <ChevronDown
                  className={cn(
                    "mt-0.5 h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 sm:mt-0",
                    riskConfigOpen && "rotate-180",
                  )}
                />
                <div className="min-w-0">
                  <h2 className="text-lg font-semibold">风险触发条件配置</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    定义自动扫描时命中的情形；命中后按默认等级生成预警（可在个案中覆写）。当前启用 {enabledCount} / {rules.length}{" "}
                    条。点击标题可{riskConfigOpen ? "收起" : "展开"}规则列表。
                  </p>
                </div>
              </button>
            </CollapsibleTrigger>
            <Button
              type="button"
              size="sm"
              className="shrink-0 gap-1 self-start sm:self-center"
              onClick={(e) => {
                e.stopPropagation();
                openCreate();
              }}
            >
              <Plus className="h-4 w-4" />
              新增规则
            </Button>
          </div>
          <CollapsibleContent className="overflow-hidden">
            <div className="overflow-x-auto border-t border-border/60">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="min-w-[200px]">触发条件</TableHead>
                    <TableHead className="min-w-[240px]">说明</TableHead>
                    <TableHead className="whitespace-nowrap">默认等级</TableHead>
                    <TableHead className="whitespace-nowrap">启用</TableHead>
                    <TableHead className="whitespace-nowrap text-right">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rules.map((rule) => (
                    <TableRow key={rule.id} className={!rule.enabled ? "opacity-60" : undefined}>
                      <TableCell className="font-medium align-top">
                        <div className="flex items-start gap-2">
                          <span>{rule.name}</span>
                          {!rule.enabled && (
                            <Badge variant="secondary" className="text-[10px] shrink-0">
                              已禁用
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground align-top max-w-md">
                        <span className="line-clamp-3" title={rule.description}>
                          {rule.description || "—"}
                        </span>
                      </TableCell>
                      <TableCell className="align-top">
                        <span className={levelBadgeClass(rule.defaultLevel)}>{rule.defaultLevel}</span>
                      </TableCell>
                      <TableCell className="align-top">
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={rule.enabled}
                            onCheckedChange={(v) => toggleRule(rule.id, v)}
                            aria-label={rule.enabled ? "禁用规则" : "启用规则"}
                          />
                          <span className="text-xs text-muted-foreground">{rule.enabled ? "开" : "关"}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right align-top">
                        <Button type="button" variant="ghost" size="sm" className="gap-1" onClick={() => openEdit(rule)}>
                          <Pencil className="h-3.5 w-3.5" />
                          编辑
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      <Dialog open={ruleDialogOpen} onOpenChange={setRuleDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingRule ? "编辑风险触发条件" : "新增风险触发条件"}</DialogTitle>
            <DialogDescription>
              保存后将用于自动风险扫描与预警分级；禁用的规则不会参与扫描。
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="rule-name">条件名称</Label>
              <Input
                id="rule-name"
                placeholder="如：近3年内被行政处罚"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="rule-desc">说明（可选）</Label>
              <Textarea
                id="rule-desc"
                placeholder="数据来源、判定口径、例外情况等"
                rows={4}
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>命中后默认风险等级</Label>
              <Select value={formLevel} onValueChange={(v) => setFormLevel(v as RiskLevel)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="高">高</SelectItem>
                  <SelectItem value="中">中</SelectItem>
                  <SelectItem value="低">低</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button type="button" variant="outline" onClick={() => setRuleDialogOpen(false)}>
              取消
            </Button>
            <Button type="button" onClick={saveRule}>
              保存
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold">黑名单管理</h2>
              <p className="text-sm text-muted-foreground mt-1">
                每条记录须关联上方「风险触发条件」；<strong className="font-medium text-foreground">风险等级</strong>与对应规则默认等级一致。
              </p>
            </div>
            <Button size="sm" type="button" className="shrink-0">
              <Ban className="h-4 w-4 mr-1" />
              添加
            </Button>
          </div>
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="whitespace-nowrap">品牌</TableHead>
                    <TableHead className="min-w-[180px]">关联触发条件</TableHead>
                    <TableHead className="min-w-[200px]">个案说明</TableHead>
                    <TableHead className="whitespace-nowrap">风险等级</TableHead>
                    <TableHead className="whitespace-nowrap">数据来源</TableHead>
                    <TableHead className="whitespace-nowrap">加入时间</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {blacklistSeed.map((b) => {
                    const rule = resolveRule(rules, b.ruleId);
                    const level = rule?.defaultLevel ?? "中";
                    return (
                      <TableRow key={`${b.brand}-${b.addedDate}`}>
                        <TableCell className="font-medium whitespace-nowrap">{b.brand}</TableCell>
                        <TableCell className="text-sm">
                          {rule ? (
                            <span className="font-medium text-foreground">{rule.name}</span>
                          ) : (
                            <span className="text-destructive text-xs">规则不存在（{b.ruleId}）</span>
                          )}
                          {rule && !rule.enabled && (
                            <Badge variant="outline" className="ml-2 text-[10px]">
                              规则已禁用
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground max-w-xs">{b.caseNote}</TableCell>
                        <TableCell>
                          <span className={levelBadgeClass(level)}>{level}</span>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground whitespace-nowrap">{b.source}</TableCell>
                        <TableCell className="text-sm text-muted-foreground whitespace-nowrap">{b.addedDate}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold">风险扫描结果</h2>
              <p className="text-sm text-muted-foreground mt-1">
                展示最近一次自动扫描命中项；<strong className="font-medium text-foreground">命中触发条件</strong>与<strong className="font-medium text-foreground">命中等级</strong>与配置一致（禁用的规则不再参与扫描，历史行仍保留展示）。
              </p>
            </div>
            <Button size="sm" variant="outline" type="button" className="shrink-0">
              <RefreshCw className="h-4 w-4 mr-1" />
              重新扫描
            </Button>
          </div>
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="whitespace-nowrap">品牌</TableHead>
                    <TableHead className="min-w-[200px]">命中触发条件</TableHead>
                    <TableHead className="whitespace-nowrap">命中等级</TableHead>
                    <TableHead className="whitespace-nowrap">规则状态</TableHead>
                    <TableHead className="min-w-[180px]">处置建议</TableHead>
                    <TableHead className="whitespace-nowrap">扫描时间</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {riskScanSeed.map((r) => {
                    const rule = resolveRule(rules, r.ruleId);
                    const level = rule?.defaultLevel ?? "中";
                    return (
                      <TableRow key={`${r.brand}-${r.hitAt}`}>
                        <TableCell className="font-medium whitespace-nowrap">{r.brand}</TableCell>
                        <TableCell className="text-sm">
                          {rule ? (
                            <span className="font-medium text-foreground">{rule.name}</span>
                          ) : (
                            <span className="text-destructive text-xs">规则不存在（{r.ruleId}）</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <span className={levelBadgeClass(level)}>{level}</span>
                        </TableCell>
                        <TableCell>
                          {rule ? (
                            rule.enabled ? (
                              <Badge variant="secondary" className="font-normal">
                                已启用
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="text-muted-foreground">
                                已禁用
                              </Badge>
                            )
                          ) : (
                            <span className="text-xs text-muted-foreground">—</span>
                          )}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground max-w-xs">{r.suggestion}</TableCell>
                        <TableCell className="text-sm text-muted-foreground whitespace-nowrap tabular-nums">{r.hitAt}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

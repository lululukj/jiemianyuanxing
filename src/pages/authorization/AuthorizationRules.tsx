import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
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
import { Gavel, Plus, Pencil } from "lucide-react";

type RuleRow = {
  id: string;
  name: string;
  priority: number;
  scope: string;
  trademarkClasses: string;
  channelLimit: string;
  enabled: boolean;
  updatedAt: string;
};

const initialRules: RuleRow[] = [
  {
    id: "RULE-TM-01",
    name: "鞋类商品必须绑定第25类商标",
    priority: 100,
    scope: "全平台在售 SKU",
    trademarkClasses: "第 25 类（鞋、服装）",
    channelLimit: "线上旗舰店、授权经销需一致",
    enabled: true,
    updatedAt: "2024-03-01",
  },
  {
    id: "RULE-TM-02",
    name: "授权到期前 30 天预警",
    priority: 90,
    scope: "已授权商品列表",
    trademarkClasses: "—",
    channelLimit: "自动冻结未续授权 SKU 上架",
    enabled: true,
    updatedAt: "2024-02-20",
  },
  {
    id: "RULE-TM-03",
    name: "拼多多/特价渠道单独审批",
    priority: 80,
    scope: "渠道授权",
    trademarkClasses: "与主授权一致",
    channelLimit: "需附加价格带与活动报备",
    enabled: true,
    updatedAt: "2024-02-10",
  },
  {
    id: "RULE-TM-04",
    name: "跨境出口需补充海关备案",
    priority: 70,
    scope: "跨境/出口场景",
    trademarkClasses: "注册地与中国大陆一致或提供许可链",
    channelLimit: "独立备案编号必填",
    enabled: false,
    updatedAt: "2024-01-15",
  },
];

export default function AuthorizationRules() {
  const [rules, setRules] = useState<RuleRow[]>(initialRules);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<RuleRow | null>(null);

  const toggleRule = (id: string) => {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r)),
    );
    toast.success("规则状态已更新（演示）");
  };

  const openNew = () => {
    setEditing(null);
    setDialogOpen(true);
  };

  const openEdit = (row: RuleRow) => {
    setEditing(row);
    setDialogOpen(true);
  };

  const onSaveRule = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success(editing ? "规则已保存（演示）" : "已新增规则（演示）");
    setDialogOpen(false);
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-header">授权规则</h1>
        <p className="page-description">
          配置商标授权准入、类目与渠道约束、到期预警等规则；启用后作用于新申请与已授权商品校验。
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="stat-card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Gavel className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{rules.filter((r) => r.enabled).length}</p>
              <p className="text-xs text-muted-foreground">已启用规则</p>
            </div>
          </div>
        </Card>
        <Card className="stat-card">
          <div>
            <p className="text-2xl font-bold">{rules.length}</p>
            <p className="text-xs text-muted-foreground">规则总数</p>
          </div>
        </Card>
        <Card className="stat-card flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">最高优先级</p>
            <p className="text-lg font-semibold">
              {Math.max(...rules.map((r) => r.priority))}
            </p>
          </div>
          <Button onClick={openNew}>
            <Plus className="h-4 w-4 mr-2" />
            新增规则
          </Button>
        </Card>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">启用</TableHead>
              <TableHead>规则名称</TableHead>
              <TableHead className="w-[90px]">优先级</TableHead>
              <TableHead>适用范围</TableHead>
              <TableHead>商标类目要求</TableHead>
              <TableHead>渠道/补充</TableHead>
              <TableHead>更新日期</TableHead>
              <TableHead className="w-[100px]">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rules
              .slice()
              .sort((a, b) => b.priority - a.priority)
              .map((row) => (
                <TableRow key={row.id}>
                  <TableCell>
                    <Switch checked={row.enabled} onCheckedChange={() => toggleRule(row.id)} />
                  </TableCell>
                  <TableCell className="font-medium max-w-[220px]">{row.name}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{row.priority}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground max-w-[200px]">
                    {row.scope}
                  </TableCell>
                  <TableCell className="text-sm max-w-[220px]">{row.trademarkClasses}</TableCell>
                  <TableCell className="text-sm max-w-[240px]">{row.channelLimit}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{row.updatedAt}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" onClick={() => openEdit(row)}>
                      <Pencil className="h-4 w-4 mr-1" />
                      编辑
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editing ? "编辑授权规则" : "新增授权规则"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={onSaveRule} className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="ruleName">规则名称</Label>
              <Input
                id="ruleName"
                defaultValue={editing?.name}
                placeholder="简要描述规则用途"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-2">
                <Label htmlFor="priority">优先级（数字越大越先匹配）</Label>
                <Input
                  id="priority"
                  type="number"
                  defaultValue={editing?.priority ?? 50}
                  min={1}
                  max={999}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label>默认启用</Label>
                <Select defaultValue={editing?.enabled !== false ? "yes" : "no"}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="yes">是</SelectItem>
                    <SelectItem value="no">否</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="scope">适用范围</Label>
              <Input id="scope" defaultValue={editing?.scope} placeholder="如：全平台 / 指定渠道" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="classes">商标类目要求</Label>
              <Textarea
                id="classes"
                rows={2}
                defaultValue={editing?.trademarkClasses}
                placeholder="第 25 类说明或「—」"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="channel">渠道与补充约束</Label>
              <Textarea
                id="channel"
                rows={2}
                defaultValue={editing?.channelLimit}
                placeholder="渠道白名单、价格带、报备要求等"
                required
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                取消
              </Button>
              <Button type="submit">保存</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

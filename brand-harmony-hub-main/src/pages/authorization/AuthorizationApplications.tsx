import { useState } from "react";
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
import { FileSignature, Plus, Search, Eye, CheckCircle, XCircle, Clock } from "lucide-react";

const pendingApps = [
  {
    id: "TM-AUTH-2024-018",
    brand: "安踏",
    regNo: "第 12345678 号",
    licensee: "华东某体育用品有限公司",
    scope: "跑步鞋、训练鞋；天猫/京东旗舰店",
    type: "非独占",
    status: "pending" as const,
    submittedAt: "2024-03-15 11:20",
  },
  {
    id: "TM-AUTH-2024-017",
    brand: "李宁",
    regNo: "第 23456789 号",
    licensee: "华南某商贸中心",
    scope: "运动服装；指定线下 12 城专柜",
    type: "区域独占",
    status: "pending" as const,
    submittedAt: "2024-03-14 16:05",
  },
  {
    id: "TM-AUTH-2024-016",
    brand: "特步",
    regNo: "第 34567890 号",
    licensee: "某电商运营服务商",
    scope: "板鞋、休闲鞋；拼多多渠道",
    type: "非独占",
    status: "pending" as const,
    submittedAt: "2024-03-14 09:40",
  },
];

const historyApps = [
  {
    id: "TM-AUTH-2024-010",
    brand: "361°",
    regNo: "第 45678901 号",
    licensee: "西北某经销联合体",
    result: "通过",
    reviewedAt: "2024-03-10",
    reviewer: "法务-周",
  },
  {
    id: "TM-AUTH-2024-008",
    brand: "匹克",
    regNo: "第 56789012 号",
    licensee: "某跨境贸易公司",
    result: "驳回",
    reviewedAt: "2024-03-08",
    reviewer: "法务-周",
  },
];

const statusMap = {
  pending: { label: "待审核", class: "status-badge-warning" },
};

export default function AuthorizationApplications() {
  const [open, setOpen] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success("已提交授权申请（演示）", { description: "实际环境将同步至审批流与电子签章。" });
    setOpen(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-header">商标授权申请</h1>
        <p className="page-description">
          提交与审核商标使用授权：被授权方、注册号、授权范围与渠道，通过后进入已授权商品备案。
        </p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <Card className="stat-card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-warning/10 flex items-center justify-center">
              <Clock className="h-5 w-5 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold">{pendingApps.length}</p>
              <p className="text-xs text-muted-foreground">待审核</p>
            </div>
          </div>
        </Card>
        <Card className="stat-card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
              <CheckCircle className="h-5 w-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold">46</p>
              <p className="text-xs text-muted-foreground">本月已通过</p>
            </div>
          </div>
        </Card>
        <Card className="stat-card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-destructive/10 flex items-center justify-center">
              <XCircle className="h-5 w-5 text-destructive" />
            </div>
            <div>
              <p className="text-2xl font-bold">5</p>
              <p className="text-xs text-muted-foreground">本月已驳回</p>
            </div>
          </div>
        </Card>
        <Card className="stat-card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <FileSignature className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">182</p>
              <p className="text-xs text-muted-foreground">在途授权总数</p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-4">
        <div className="flex flex-wrap items-center gap-3 justify-between">
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="搜索申请编号、品牌、被授权方..." className="pl-9" />
          </div>
          <Button onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            新建授权申请
          </Button>
        </div>
      </Card>

      <Card>
        <div className="px-4 py-3 border-b">
          <h2 className="text-sm font-semibold">待审核申请</h2>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>申请编号</TableHead>
              <TableHead>品牌</TableHead>
              <TableHead>商标注册号</TableHead>
              <TableHead>被授权方</TableHead>
              <TableHead>授权类型</TableHead>
              <TableHead>提交时间</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pendingApps.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="font-mono text-sm">{row.id}</TableCell>
                <TableCell className="font-medium">{row.brand}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{row.regNo}</TableCell>
                <TableCell className="max-w-[200px] truncate" title={row.licensee}>
                  {row.licensee}
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{row.type}</Badge>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{row.submittedAt}</TableCell>
                <TableCell>
                  <span className={statusMap[row.status].class}>{statusMap[row.status].label}</span>
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4 mr-1" />
                      详情
                    </Button>
                    <Button variant="ghost" size="sm" className="text-success">
                      通过
                    </Button>
                    <Button variant="ghost" size="sm" className="text-destructive">
                      驳回
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <Card>
        <div className="px-4 py-3 border-b">
          <h2 className="text-sm font-semibold">近期审批记录</h2>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>申请编号</TableHead>
              <TableHead>品牌</TableHead>
              <TableHead>被授权方</TableHead>
              <TableHead>结果</TableHead>
              <TableHead>审核时间</TableHead>
              <TableHead>审核人</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {historyApps.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="font-mono text-sm">{row.id}</TableCell>
                <TableCell className="font-medium">{row.brand}</TableCell>
                <TableCell className="max-w-[220px] truncate">{row.licensee}</TableCell>
                <TableCell>
                  <span
                    className={
                      row.result === "通过" ? "status-badge-success" : "status-badge-danger"
                    }
                  >
                    {row.result}
                  </span>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{row.reviewedAt}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{row.reviewer}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>新建商标授权申请</DialogTitle>
          </DialogHeader>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="brand">品牌名称</Label>
              <Input id="brand" placeholder="如：安踏" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="regNo">商标注册号</Label>
              <Input id="regNo" placeholder="第 12345678 号" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="licensee">被授权方全称</Label>
              <Input id="licensee" placeholder="企业营业执照名称" required />
            </div>
            <div className="grid gap-2">
              <Label>授权类型</Label>
              <Select required>
                <SelectTrigger>
                  <SelectValue placeholder="请选择" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="非独占">非独占</SelectItem>
                  <SelectItem value="区域独占">区域独占</SelectItem>
                  <SelectItem value="渠道独占">渠道独占</SelectItem>
                  <SelectItem value="品类独占">品类独占</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="scope">授权范围（品类/渠道/地域）</Label>
              <Textarea
                id="scope"
                rows={3}
                placeholder="示例：跑步鞋类；天猫、京东官方旗舰店；中国大陆。"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-2">
                <Label htmlFor="start">授权开始</Label>
                <Input id="start" type="date" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="end">授权结束</Label>
                <Input id="end" type="date" required />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                取消
              </Button>
              <Button type="submit">提交申请</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

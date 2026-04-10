import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Plus, Eye, Import, ChevronDown, UserPlus, Share2, Copy } from "lucide-react";
import { toast } from "sonner";
import QRCode from "react-qr-code";

const enterprises = [
  { name: "晋江市恒发鞋服有限公司", code: "91350582MA5F1234X5", type: "核心企业", industry: "运动鞋服", contact: "张经理", phone: "138****1234", status: "已认证", joinDate: "2024-06-15" },
  { name: "晋江安踏体育用品有限公司", code: "91350582MA5G5678Y2", type: "核心企业", industry: "运动鞋服", contact: "李总", phone: "139****5678", status: "已认证", joinDate: "2024-08-20" },
  { name: "三六一度(福建)体育用品有限公司", code: "91350582MA5H9012Z8", type: "供应商", industry: "运动鞋服", contact: "王经理", phone: "136****9012", status: "审核中", joinDate: "2025-01-10" },
  { name: "特步(晋江)鞋服有限公司", code: "91350582MA5J3456A1", type: "经销商", industry: "休闲鞋服", contact: "赵总", phone: "137****3456", status: "已认证", joinDate: "2024-11-05" },
  { name: "晋江劲霸男装股份有限公司", code: "91350582MA5K7890B4", type: "供应商", industry: "男装", contact: "陈经理", phone: "135****7890", status: "已认证", joinDate: "2025-03-01" },
  { name: "福建晋江鞋服供应链有限公司", code: "91350582MA5L2345C7", type: "供应商", industry: "纺织鞋服", contact: "刘经理", phone: "133****2345", status: "待审核", joinDate: "2026-02-18" },
];

const typeColor: Record<string, string> = {
  核心企业: "bg-primary text-primary-foreground",
  供应商: "bg-info text-info-foreground",
  经销商: "bg-warning text-warning-foreground",
};

const statusVariant: Record<string, "default" | "secondary" | "outline"> = {
  已认证: "default", 审核中: "outline", 待审核: "secondary",
};

const Enterprise = () => {
  const [manualOpen, setManualOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [inviteId, setInviteId] = useState(() => crypto.randomUUID());

  const [form, setForm] = useState({
    name: "",
    code: "",
    type: "供应商",
    contact: "",
    phone: "",
  });

  const inviteUrl = useMemo(
    () => `${window.location.origin}/apply/enterprise?invite=${encodeURIComponent(inviteId)}`,
    [inviteId],
  );

  const openShare = () => {
    setInviteId(crypto.randomUUID());
    setShareOpen(true);
  };

  const copyInviteLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      toast.success("邀请链接已复制");
    } catch {
      toast.error("复制失败，请手动选择链接复制");
    }
  };

  const submitManual = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.code.trim()) {
      toast.error("请填写企业名称与统一社会信用代码");
      return;
    }
    toast.success("已提交企业信息（演示）");
    setManualOpen(false);
    setForm({ name: "", code: "", type: "供应商", contact: "", phone: "" });
  };

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">企业管理</h1>
          <p className="text-sm text-muted-foreground">供应链合作企业信息管理</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            type="button"
            variant="outline"
            className="gap-2"
            onClick={() => toast.info("请配置供应商系统对接后使用导入功能")}
          >
            <Import className="h-4 w-4" />
            从供应商系统导入
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button type="button" className="gap-2">
                <Plus className="h-4 w-4" />
                添加企业
                <ChevronDown className="h-4 w-4 opacity-70" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <DropdownMenuItem className="gap-2 cursor-pointer" onClick={() => setManualOpen(true)}>
                <UserPlus className="h-4 w-4" />
                手动添加企业
              </DropdownMenuItem>
              <DropdownMenuItem className="gap-2 cursor-pointer" onClick={openShare}>
                <Share2 className="h-4 w-4" />
                分享申请
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <Dialog open={manualOpen} onOpenChange={setManualOpen}>
        <DialogContent className="sm:max-w-md">
          <form onSubmit={submitManual}>
            <DialogHeader>
              <DialogTitle>手动添加企业</DialogTitle>
              <DialogDescription>填写企业基本信息，提交后进入审核流程（演示）。</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="ent-name">企业名称</Label>
                <Input
                  id="ent-name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="请输入企业全称"
                  autoComplete="organization"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ent-code">统一社会信用代码</Label>
                <Input
                  id="ent-code"
                  value={form.code}
                  onChange={(e) => setForm((f) => ({ ...f, code: e.target.value }))}
                  placeholder="18位代码"
                  className="font-mono text-sm"
                />
              </div>
              <div className="space-y-2">
                <Label>企业类型</Label>
                <Select value={form.type} onValueChange={(v) => setForm((f) => ({ ...f, type: v }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="核心企业">核心企业</SelectItem>
                    <SelectItem value="供应商">供应商</SelectItem>
                    <SelectItem value="经销商">经销商</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="ent-contact">联系人</Label>
                  <Input
                    id="ent-contact"
                    value={form.contact}
                    onChange={(e) => setForm((f) => ({ ...f, contact: e.target.value }))}
                    placeholder="姓名"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ent-phone">联系电话</Label>
                  <Input
                    id="ent-phone"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    placeholder="手机"
                    type="tel"
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setManualOpen(false)}>
                取消
              </Button>
              <Button type="submit">提交</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={shareOpen} onOpenChange={setShareOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>分享入驻申请</DialogTitle>
            <DialogDescription>
              将下方链接或二维码发给供应商，对方打开即可进入企业入驻申请页。
            </DialogDescription>
          </DialogHeader>
          <Card className="p-5 space-y-4 border-dashed bg-muted/30">
            <div className="flex flex-col items-center gap-3">
              <div className="rounded-xl bg-white p-3 shadow-sm">
                <QRCode value={inviteUrl} size={176} level="M" />
              </div>
              <p className="text-xs text-muted-foreground text-center">扫码打开申请页</p>
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">邀请链接</Label>
              <div className="flex gap-2">
                <Input readOnly value={inviteUrl} className="font-mono text-xs h-9" />
                <Button type="button" variant="secondary" size="icon" className="h-9 w-9 shrink-0" onClick={copyInviteLink}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
          <DialogFooter className="sm:justify-between gap-2">
            <Button type="button" variant="outline" className="gap-2" onClick={copyInviteLink}>
              <Copy className="h-4 w-4" />
              复制链接
            </Button>
            <Button type="button" onClick={() => setShareOpen(false)}>
              完成
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[
          { label: "合作企业总数", value: "1,286" },
          { label: "核心企业", value: "128" },
          { label: "供应商", value: "856" },
          { label: "经销商", value: "302" },
        ].map((s) => (
          <Card key={s.label} className="p-4 text-center">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-bold mt-1">{s.value}</p>
          </Card>
        ))}
      </div>

      <Card className="p-4">
        <div className="flex items-center gap-3">
          <Search className="h-4 w-4 text-muted-foreground" />
          <Input placeholder="搜索企业名称、统一社会信用代码..." className="h-9 flex-1" />
        </div>
      </Card>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>企业名称</TableHead>
              <TableHead>信用代码</TableHead>
              <TableHead>类型</TableHead>
              <TableHead>行业</TableHead>
              <TableHead>联系人</TableHead>
              <TableHead>电话</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>入驻日期</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {enterprises.map((e) => (
              <TableRow key={e.code} className="hover:bg-muted/50">
                <TableCell className="font-medium">{e.name}</TableCell>
                <TableCell className="font-mono text-xs">{e.code}</TableCell>
                <TableCell><Badge className={`${typeColor[e.type]} text-[10px]`}>{e.type}</Badge></TableCell>
                <TableCell className="text-sm">{e.industry}</TableCell>
                <TableCell>{e.contact}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{e.phone}</TableCell>
                <TableCell><Badge variant={statusVariant[e.status]} className="text-[10px]">{e.status}</Badge></TableCell>
                <TableCell className="text-sm text-muted-foreground">{e.joinDate}</TableCell>
                <TableCell><Button variant="ghost" size="sm"><Eye className="h-4 w-4" /></Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
};

export default Enterprise;

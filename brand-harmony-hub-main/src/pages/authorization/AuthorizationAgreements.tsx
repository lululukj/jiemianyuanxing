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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/components/ui/sonner";
import {
  FileStack,
  Plus,
  Search,
  Download,
  Eye,
  Upload,
  PenLine,
  Archive,
  CheckCircle2,
} from "lucide-react";

type AgreementStatus = "生效中" | "签署中" | "已到期" | "已归档";

type AgreementRow = {
  id: string;
  title: string;
  version: string;
  brand: string;
  counterparty: string;
  template: string;
  status: AgreementStatus;
  signedAt: string | null;
  validFrom: string;
  validTo: string;
  updatedAt: string;
};

const agreements: AgreementRow[] = [
  {
    id: "AGR-2024-031",
    title: "商标使用许可协议",
    version: "v3.2",
    brand: "安踏",
    counterparty: "华东某体育用品有限公司",
    template: "鞋服类-独占许可（标准）",
    status: "生效中",
    signedAt: "2024-02-01",
    validFrom: "2024-02-01",
    validTo: "2026-01-31",
    updatedAt: "2024-02-01",
  },
  {
    id: "AGR-2024-028",
    title: "补充协议-渠道价格报备",
    version: "v1.0",
    brand: "李宁",
    counterparty: "华南某商贸中心",
    template: "渠道补充（拼多多）",
    status: "签署中",
    signedAt: null,
    validFrom: "—",
    validTo: "—",
    updatedAt: "2024-03-14",
  },
  {
    id: "AGR-2023-156",
    title: "商标使用许可协议",
    version: "v2.1",
    brand: "特步",
    counterparty: "某电商运营服务商",
    template: "鞋服类-非独占",
    status: "已到期",
    signedAt: "2023-01-10",
    validFrom: "2023-01-10",
    validTo: "2024-01-09",
    updatedAt: "2024-01-15",
  },
  {
    id: "AGR-2022-088",
    title: "商标使用许可协议",
    version: "v2.0",
    brand: "361°",
    counterparty: "西北某经销联合体",
    template: "鞋服类-区域独占",
    status: "已归档",
    signedAt: "2022-06-01",
    validFrom: "2022-06-01",
    validTo: "2023-05-31",
    updatedAt: "2023-06-01",
  },
];

const templates = [
  { id: "tpl-1", name: "鞋服类-独占许可（标准）", version: "v3.2", updatedAt: "2024-01-15" },
  { id: "tpl-2", name: "鞋服类-非独占", version: "v3.1", updatedAt: "2024-01-10" },
  { id: "tpl-3", name: "渠道补充（拼多多）", version: "v1.0", updatedAt: "2024-03-01" },
];

const statusClass: Record<AgreementStatus, string> = {
  生效中: "status-badge-success",
  签署中: "status-badge-warning",
  已到期: "status-badge-danger",
  已归档: "status-badge-info",
};

export default function AuthorizationAgreements() {
  const [uploadOpen, setUploadOpen] = useState(false);
  const [newOpen, setNewOpen] = useState(false);

  const onUpload = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("模板已上传（演示）", { description: "实际环境将写入对象存储并生成版本记录。" });
    setUploadOpen(false);
  };

  const onCreate = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("已生成协议草稿（演示）", { description: "可进入电子签章流程推送被授权方签署。" });
    setNewOpen(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-header">品牌商标授权协议管理</h1>
        <p className="page-description">
          管理授权协议模板与已签署实例：版本留痕、签署状态、有效期与归档；支持与授权申请、已授权商品关联（演示数据）。
        </p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <Card className="stat-card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold">{agreements.filter((a) => a.status === "生效中").length}</p>
              <p className="text-xs text-muted-foreground">生效中协议</p>
            </div>
          </div>
        </Card>
        <Card className="stat-card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-warning/10 flex items-center justify-center">
              <PenLine className="h-5 w-5 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold">{agreements.filter((a) => a.status === "签署中").length}</p>
              <p className="text-xs text-muted-foreground">待签署 / 流转中</p>
            </div>
          </div>
        </Card>
        <Card className="stat-card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <FileStack className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{templates.length}</p>
              <p className="text-xs text-muted-foreground">协议模板数</p>
            </div>
          </div>
        </Card>
        <Card className="stat-card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
              <Archive className="h-5 w-5 text-muted-foreground" />
            </div>
            <div>
              <p className="text-2xl font-bold">{agreements.filter((a) => a.status === "已归档").length}</p>
              <p className="text-xs text-muted-foreground">已归档</p>
            </div>
          </div>
        </Card>
      </div>

      <Tabs defaultValue="instances" className="w-full">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <TabsList>
            <TabsTrigger value="instances">协议实例</TabsTrigger>
            <TabsTrigger value="templates">协议模板</TabsTrigger>
          </TabsList>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => setUploadOpen(true)}>
              <Upload className="h-4 w-4 mr-2" />
              上传模板
            </Button>
            <Button onClick={() => setNewOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              从模板新建协议
            </Button>
          </div>
        </div>

        <TabsContent value="instances" className="mt-4 space-y-4">
          <Card className="p-4">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="搜索协议编号、品牌、被授权方..." className="pl-9" />
            </div>
          </Card>

          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>协议编号</TableHead>
                  <TableHead>名称</TableHead>
                  <TableHead>版本</TableHead>
                  <TableHead>品牌</TableHead>
                  <TableHead>被授权方</TableHead>
                  <TableHead>所用模板</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>签署日</TableHead>
                  <TableHead>有效期</TableHead>
                  <TableHead>更新</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {agreements.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="font-mono text-sm whitespace-nowrap">{row.id}</TableCell>
                    <TableCell className="font-medium max-w-[140px]">{row.title}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{row.version}</Badge>
                    </TableCell>
                    <TableCell>{row.brand}</TableCell>
                    <TableCell className="max-w-[160px] truncate" title={row.counterparty}>
                      {row.counterparty}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground max-w-[180px] truncate">
                      {row.template}
                    </TableCell>
                    <TableCell>
                      <span className={statusClass[row.status]}>{row.status}</span>
                    </TableCell>
                    <TableCell className="text-sm whitespace-nowrap">
                      {row.signedAt ?? "—"}
                    </TableCell>
                    <TableCell className="text-sm whitespace-nowrap">
                      {row.validFrom} ~ {row.validTo}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{row.updatedAt}</TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="mt-4">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>模板名称</TableHead>
                  <TableHead>当前版本</TableHead>
                  <TableHead>最近更新</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {templates.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell className="font-medium">{t.name}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{t.version}</Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{t.updatedAt}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4 mr-1" />
                        下载
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>上传协议模板</DialogTitle>
          </DialogHeader>
          <form onSubmit={onUpload} className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="tplName">模板名称</Label>
              <Input id="tplName" placeholder="如：鞋服类-直播渠道补充" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="tplVer">版本号</Label>
              <Input id="tplVer" placeholder="v1.0" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="file">文件</Label>
              <Input id="file" type="file" accept=".pdf,.doc,.docx" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="remark">说明</Label>
              <Textarea id="remark" rows={2} placeholder="变更要点（可选）" />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setUploadOpen(false)}>
                取消
              </Button>
              <Button type="submit">确认上传</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={newOpen} onOpenChange={setNewOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>从模板新建协议</DialogTitle>
          </DialogHeader>
          <form onSubmit={onCreate} className="space-y-4">
            <div className="grid gap-2">
              <Label>选用模板</Label>
              <Select required>
                <SelectTrigger>
                  <SelectValue placeholder="请选择模板" />
                </SelectTrigger>
                <SelectContent>
                  {templates.map((t) => (
                    <SelectItem key={t.id} value={t.id}>
                      {t.name}（{t.version}）
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="agrBrand">品牌</Label>
              <Input id="agrBrand" placeholder="如：匹克" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="agrParty">被授权方全称</Label>
              <Input id="agrParty" required />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-2">
                <Label htmlFor="vFrom">授权开始</Label>
                <Input id="vFrom" type="date" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="vTo">授权结束</Label>
                <Input id="vTo" type="date" required />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setNewOpen(false)}>
                取消
              </Button>
              <Button type="submit">生成草稿</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

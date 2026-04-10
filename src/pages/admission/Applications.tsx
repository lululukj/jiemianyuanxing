import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Search, FileText, Eye, CheckCircle, XCircle, Clock, Download } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const mockApplications = [
  { id: "APP-2024-001", brand: "特步", category: "跑步装备", level: "A", status: "pending", time: "2024-03-15 14:30", contact: "张经理", phone: "138****5678" },
  { id: "APP-2024-002", brand: "安踏", category: "运动休闲", level: "S", status: "pending", time: "2024-03-15 10:20", contact: "李总", phone: "139****1234" },
  { id: "APP-2024-003", brand: "361°", category: "跑步装备", level: "A", status: "pending", time: "2024-03-14 16:45", contact: "王主管", phone: "137****9876" },
  { id: "APP-2024-004", brand: "李宁", category: "运动休闲", level: "S", status: "pending", time: "2024-03-14 09:10", contact: "赵经理", phone: "136****5432" },
  { id: "APP-2024-005", brand: "匹克", category: "户外鞋服", level: "B", status: "pending", time: "2024-03-13 11:00", contact: "刘总监", phone: "135****8765" },
];

const mockApproved = [
  { id: "APP-2024-098", brand: "骆驼", category: "户外鞋服", level: "A", status: "approved", time: "2024-03-10", reviewer: "陈审核员", result: "通过" },
  { id: "APP-2024-095", brand: "森马鞋服", category: "童装鞋服", level: "S", status: "approved", time: "2024-03-09", reviewer: "陈审核员", result: "通过" },
  { id: "APP-2024-090", brand: "某鞋服品牌", category: "潮流鞋服", level: "C", status: "rejected", time: "2024-03-08", reviewer: "王审核员", result: "驳回" },
];

const statusMap: Record<string, { label: string; class: string }> = {
  pending: { label: "待审核", class: "status-badge-warning" },
  approved: { label: "已通过", class: "status-badge-success" },
  rejected: { label: "已驳回", class: "status-badge-danger" },
};

export default function Applications() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState<typeof mockApplications[0] | null>(null);

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const openDetail = (app: typeof mockApplications[0]) => {
    setSelectedApp(app);
    setDetailOpen(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-header">入驻申请工作台</h1>
        <p className="page-description">管理品牌入驻申请，审核资质文件，处理入驻流程</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <Card className="stat-card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Clock className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{mockApplications.length}</p>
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
              <p className="text-2xl font-bold text-foreground">128</p>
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
              <p className="text-2xl font-bold text-foreground">12</p>
              <p className="text-xs text-muted-foreground">本月已驳回</p>
            </div>
          </div>
        </Card>
        <Card className="stat-card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-warning/10 flex items-center justify-center">
              <FileText className="h-5 w-5 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">3.2h</p>
              <p className="text-xs text-muted-foreground">平均审核时长</p>
            </div>
          </div>
        </Card>
      </div>

      <Tabs defaultValue="pending" className="w-full">
        <TabsList>
          <TabsTrigger value="pending">待审申请列表</TabsTrigger>
          <TabsTrigger value="approved">已审批记录日志</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="mt-4 space-y-4">
          <Card className="p-4">
            <div className="flex items-center gap-3 flex-wrap">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="搜索品牌名称或申请编号..." className="pl-9" />
              </div>
              <Select>
                <SelectTrigger className="w-[140px]"><SelectValue placeholder="品牌等级" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="S">S级</SelectItem>
                  <SelectItem value="A">A级</SelectItem>
                  <SelectItem value="B">B级</SelectItem>
                  <SelectItem value="C">C级</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-[140px]"><SelectValue placeholder="品类筛选" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="运动休闲">运动休闲</SelectItem>
                  <SelectItem value="跑步装备">跑步装备</SelectItem>
                  <SelectItem value="户外鞋服">户外鞋服</SelectItem>
                  <SelectItem value="童装鞋服">童装鞋服</SelectItem>
                  <SelectItem value="商务鞋服">商务鞋服</SelectItem>
                  <SelectItem value="潮流鞋服">潮流鞋服</SelectItem>
                  <SelectItem value="服装">服装</SelectItem>
                </SelectContent>
              </Select>
              {selectedIds.length > 0 && (
                <div className="flex gap-2">
                  <Button size="sm" variant="default">批量通过 ({selectedIds.length})</Button>
                  <Button size="sm" variant="destructive">批量驳回</Button>
                </div>
              )}
            </div>
          </Card>

          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-10"><Checkbox checked={selectedIds.length === mockApplications.length} onCheckedChange={(c) => setSelectedIds(c ? mockApplications.map(a => a.id) : [])} /></TableHead>
                  <TableHead>申请编号</TableHead>
                  <TableHead>品牌名称</TableHead>
                  <TableHead>品类</TableHead>
                  <TableHead>等级</TableHead>
                  <TableHead>提交时间</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockApplications.map((app) => (
                  <TableRow key={app.id} className="cursor-pointer hover:bg-muted/50">
                    <TableCell><Checkbox checked={selectedIds.includes(app.id)} onCheckedChange={() => toggleSelect(app.id)} /></TableCell>
                    <TableCell className="font-mono text-sm">{app.id}</TableCell>
                    <TableCell className="font-medium">{app.brand}</TableCell>
                    <TableCell>{app.category}</TableCell>
                    <TableCell><Badge variant="outline">{app.level}级</Badge></TableCell>
                    <TableCell className="text-muted-foreground text-sm">{app.time}</TableCell>
                    <TableCell><span className={statusMap[app.status].class}>{statusMap[app.status].label}</span></TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" onClick={() => openDetail(app)}><Eye className="h-4 w-4 mr-1" />查看</Button>
                        <Button variant="ghost" size="sm" className="text-success"><CheckCircle className="h-4 w-4 mr-1" />通过</Button>
                        <Button variant="ghost" size="sm" className="text-destructive"><XCircle className="h-4 w-4 mr-1" />驳回</Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="approved" className="mt-4">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>申请编号</TableHead>
                  <TableHead>品牌名称</TableHead>
                  <TableHead>品类</TableHead>
                  <TableHead>等级</TableHead>
                  <TableHead>审核时间</TableHead>
                  <TableHead>审核员</TableHead>
                  <TableHead>结果</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockApproved.map((app) => (
                  <TableRow key={app.id}>
                    <TableCell className="font-mono text-sm">{app.id}</TableCell>
                    <TableCell className="font-medium">{app.brand}</TableCell>
                    <TableCell>{app.category}</TableCell>
                    <TableCell><Badge variant="outline">{app.level}级</Badge></TableCell>
                    <TableCell className="text-muted-foreground text-sm">{app.time}</TableCell>
                    <TableCell>{app.reviewer}</TableCell>
                    <TableCell><span className={statusMap[app.status].class}>{statusMap[app.status].label}</span></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>申请详情 - {selectedApp?.brand}</DialogTitle>
          </DialogHeader>
          {selectedApp && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold mb-3">工商信息</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div><span className="text-muted-foreground">公司名称：</span>{selectedApp.brand}有限公司</div>
                  <div><span className="text-muted-foreground">统一社会信用代码：</span>91310000MA1FL8XXXX</div>
                  <div><span className="text-muted-foreground">法人代表：</span>张三</div>
                  <div><span className="text-muted-foreground">注册资本：</span>5000万元</div>
                  <div><span className="text-muted-foreground">联系人：</span>{selectedApp.contact}</div>
                  <div><span className="text-muted-foreground">联系电话：</span>{selectedApp.phone}</div>
                </div>
              </div>
              <Separator />
              <div>
                <h3 className="text-sm font-semibold mb-3">商标与授权文件</h3>
                <div className="grid grid-cols-3 gap-3">
                  {["营业执照", "商标注册证", "品牌授权书"].map((doc) => (
                    <div key={doc} className="border rounded-lg p-3 flex flex-col items-center gap-2 hover:bg-muted/50 cursor-pointer">
                      <FileText className="h-8 w-8 text-muted-foreground" />
                      <span className="text-xs text-center">{doc}</span>
                      <Button variant="ghost" size="sm" className="text-xs"><Download className="h-3 w-3 mr-1" />预览</Button>
                    </div>
                  ))}
                </div>
              </div>
              <Separator />
              <div>
                <h3 className="text-sm font-semibold mb-3">产品清单</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>产品名称</TableHead>
                      <TableHead>SKU</TableHead>
                      <TableHead>品类</TableHead>
                      <TableHead>零售价</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow><TableCell>轻质跑鞋 Pro</TableCell><TableCell>SKU-001</TableCell><TableCell>{selectedApp.category}</TableCell><TableCell>¥499.00</TableCell></TableRow>
                    <TableRow><TableCell>复古板鞋系列</TableCell><TableCell>SKU-002</TableCell><TableCell>{selectedApp.category}</TableCell><TableCell>¥399.00</TableCell></TableRow>
                  </TableBody>
                </Table>
              </div>
              <Separator />
              <div className="flex gap-3 justify-end">
                <Button variant="destructive"><XCircle className="h-4 w-4 mr-1" />驳回申请</Button>
                <Button><CheckCircle className="h-4 w-4 mr-1" />审核通过</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

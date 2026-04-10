import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, Eye, Image } from "lucide-react";

const materials = [
  { id: "MAT-001", brand: "安踏", type: "商品主图", channel: "天猫", submitTime: "2024-03-15 10:00", status: "pending" },
  { id: "MAT-002", brand: "李宁", type: "详情页", channel: "京东", submitTime: "2024-03-15 09:30", status: "pending" },
  { id: "MAT-003", brand: "特步", type: "推广海报", channel: "抖音", submitTime: "2024-03-14 16:00", status: "pending" },
  { id: "MAT-004", brand: "361°", type: "视频素材", channel: "小红书", submitTime: "2024-03-14 14:00", status: "approved" },
];

export default function MaterialReview() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-header">多品牌物料审核台</h1>
        <p className="page-description">审核各品牌提交的物料素材，确保品牌一致性</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="stat-card"><div className="text-center"><p className="text-2xl font-bold">8</p><p className="text-xs text-muted-foreground">待审核物料</p></div></Card>
        <Card className="stat-card"><div className="text-center"><p className="text-2xl font-bold">156</p><p className="text-xs text-muted-foreground">本月已审</p></div></Card>
        <Card className="stat-card"><div className="text-center"><p className="text-2xl font-bold">94%</p><p className="text-xs text-muted-foreground">通过率</p></div></Card>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>物料编号</TableHead><TableHead>品牌</TableHead><TableHead>类型</TableHead><TableHead>渠道</TableHead><TableHead>提交时间</TableHead><TableHead>状态</TableHead><TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {materials.map((m) => (
              <TableRow key={m.id}>
                <TableCell className="font-mono text-sm">{m.id}</TableCell>
                <TableCell className="font-medium">{m.brand}</TableCell>
                <TableCell><div className="flex items-center gap-1"><Image className="h-3 w-3" />{m.type}</div></TableCell>
                <TableCell>{m.channel}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{m.submitTime}</TableCell>
                <TableCell><span className={m.status === "pending" ? "status-badge-warning" : "status-badge-success"}>{m.status === "pending" ? "待审核" : "已通过"}</span></TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm"><Eye className="h-4 w-4" /></Button>
                    {m.status === "pending" && <>
                      <Button variant="ghost" size="sm" className="text-success"><CheckCircle className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="sm" className="text-destructive"><XCircle className="h-4 w-4" /></Button>
                    </>}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

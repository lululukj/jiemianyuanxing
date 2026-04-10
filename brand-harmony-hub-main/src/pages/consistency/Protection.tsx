import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Lock, Plus, Trash2, Shield } from "lucide-react";

const keywords = [
  { brand: "安踏", keyword: "安踏官方", type: "品牌词", status: "保护中" },
  { brand: "安踏", keyword: "ANTA", type: "英文名", status: "保护中" },
  { brand: "李宁", keyword: "李宁旗舰", type: "品牌词", status: "保护中" },
  { brand: "特步", keyword: "特步正品", type: "品牌词", status: "保护中" },
];

const imageProtections = [
  { brand: "安踏", asset: "品牌LOGO", fingerprint: "已注册", violations: 0 },
  { brand: "李宁", asset: "品牌LOGO", fingerprint: "已注册", violations: 2 },
  { brand: "特步", asset: "产品主图-跑鞋", fingerprint: "已注册", violations: 1 },
];

export default function Protection() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-header">品牌关键词/图片保护</h1>
        <p className="page-description">管理品牌关键词保护列表与图片版权保护</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold flex items-center gap-2"><Lock className="h-4 w-4" />关键词保护</h2>
            <Button size="sm"><Plus className="h-4 w-4 mr-1" />添加</Button>
          </div>
          <Card>
            <Table>
              <TableHeader><TableRow><TableHead>品牌</TableHead><TableHead>关键词</TableHead><TableHead>类型</TableHead><TableHead>状态</TableHead><TableHead>操作</TableHead></TableRow></TableHeader>
              <TableBody>
                {keywords.map((k, i) => (
                  <TableRow key={i}>
                    <TableCell>{k.brand}</TableCell>
                    <TableCell className="font-medium">{k.keyword}</TableCell>
                    <TableCell><Badge variant="outline">{k.type}</Badge></TableCell>
                    <TableCell><span className="status-badge-success">{k.status}</span></TableCell>
                    <TableCell><Button variant="ghost" size="sm" className="text-destructive"><Trash2 className="h-4 w-4" /></Button></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold flex items-center gap-2"><Shield className="h-4 w-4" />图片保护</h2>
            <Button size="sm"><Plus className="h-4 w-4 mr-1" />注册</Button>
          </div>
          <Card>
            <Table>
              <TableHeader><TableRow><TableHead>品牌</TableHead><TableHead>素材</TableHead><TableHead>指纹</TableHead><TableHead>侵权次数</TableHead></TableRow></TableHeader>
              <TableBody>
                {imageProtections.map((p, i) => (
                  <TableRow key={i}>
                    <TableCell>{p.brand}</TableCell>
                    <TableCell className="font-medium">{p.asset}</TableCell>
                    <TableCell><span className="status-badge-success">{p.fingerprint}</span></TableCell>
                    <TableCell><span className={p.violations > 0 ? "text-destructive font-medium" : ""}>{p.violations}</span></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>
      </div>
    </div>
  );
}

import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { FileText, RefreshCw, Trash2 } from "lucide-react";

const contracts = [
  { brand: "安踏", contractEnd: "2024-06-30", score: 92, recommendation: "续签", reason: "核心品牌，表现优秀" },
  { brand: "李宁", contractEnd: "2024-09-30", score: 89, recommendation: "续签", reason: "高增长，用户口碑好" },
  { brand: "特步", contractEnd: "2024-05-15", score: 78, recommendation: "续签（降级）", reason: "销售增长放缓" },
  { brand: "匹克", contractEnd: "2024-04-30", score: 65, recommendation: "观察期", reason: "多项指标未达标" },
  { brand: "某鞋服品牌X", contractEnd: "2024-04-15", score: 42, recommendation: "淘汰", reason: "连续3个月不达标" },
];

export default function Contracts() {
  return (
    <div className="space-y-6">
      <div><h1 className="page-header">合同续签/淘汰决策</h1><p className="page-description">基于品牌绩效数据，辅助合同续签或淘汰决策</p></div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow><TableHead>品牌</TableHead><TableHead>合同到期</TableHead><TableHead>健康评分</TableHead><TableHead>系统建议</TableHead><TableHead>决策依据</TableHead><TableHead>操作</TableHead></TableRow>
          </TableHeader>
          <TableBody>
            {contracts.map((c) => (
              <TableRow key={c.brand}>
                <TableCell className="font-medium">{c.brand}</TableCell>
                <TableCell className="text-sm">{c.contractEnd}</TableCell>
                <TableCell><span className={c.score >= 80 ? "text-success font-bold" : c.score >= 60 ? "text-warning font-bold" : "text-destructive font-bold"}>{c.score}</span></TableCell>
                <TableCell><span className={c.recommendation === "续签" ? "status-badge-success" : c.recommendation === "淘汰" ? "status-badge-danger" : "status-badge-warning"}>{c.recommendation}</span></TableCell>
                <TableCell className="text-sm text-muted-foreground">{c.reason}</TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    {c.recommendation !== "淘汰" && <Button variant="ghost" size="sm" className="text-success"><RefreshCw className="h-4 w-4 mr-1" />续签</Button>}
                    <Button variant="ghost" size="sm" className="text-destructive"><Trash2 className="h-4 w-4 mr-1" />淘汰</Button>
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

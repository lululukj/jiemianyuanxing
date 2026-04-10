import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Search, ShieldCheck, RefreshCw } from "lucide-react";

const companies = [
  { name: "晋江市恒发鞋服有限公司", score: 92, level: "AAA", limit: "¥ 5,000,000", used: "¥ 2,300,000", usedPct: 46, industry: "运动鞋服", updateDate: "2026-04-01" },
  { name: "晋江安踏体育用品有限公司", score: 85, level: "AA", limit: "¥ 3,000,000", used: "¥ 1,800,000", usedPct: 60, industry: "运动鞋服", updateDate: "2026-03-28" },
  { name: "三六一度(福建)体育用品有限公司", score: 78, level: "A", limit: "¥ 2,000,000", used: "¥ 850,000", usedPct: 42, industry: "运动鞋服", updateDate: "2026-03-25" },
  { name: "特步(晋江)鞋服有限公司", score: 65, level: "BBB", limit: "¥ 1,000,000", used: "¥ 320,000", usedPct: 32, industry: "休闲鞋服", updateDate: "2026-03-20" },
  { name: "晋江劲霸男装股份有限公司", score: 88, level: "AA", limit: "¥ 4,000,000", used: "¥ 2,960,000", usedPct: 74, industry: "男装", updateDate: "2026-04-03" },
  { name: "福建晋江鞋服供应链有限公司", score: 72, level: "A", limit: "¥ 2,500,000", used: "¥ 2,100,000", usedPct: 84, industry: "纺织鞋服", updateDate: "2026-03-15" },
];

const levelColor: Record<string, string> = {
  AAA: "bg-success text-success-foreground",
  AA: "bg-info text-info-foreground",
  A: "bg-primary text-primary-foreground",
  BBB: "bg-warning text-warning-foreground",
};

const Credit = () => {
  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">信用评估</h1>
          <p className="text-sm text-muted-foreground">企业信用评分与授信额度管理</p>
        </div>
        <Button className="gap-2"><RefreshCw className="h-4 w-4" /> 批量重评</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[
          { label: "已评估企业", value: "1,286" },
          { label: "平均信用分", value: "82.5" },
          { label: "总授信额度", value: "¥ 15.6亿" },
          { label: "额度使用率", value: "58.3%" },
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
          <Input placeholder="搜索企业名称..." className="h-9 flex-1" />
        </div>
      </Card>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>企业名称</TableHead>
              <TableHead>行业</TableHead>
              <TableHead>信用评分</TableHead>
              <TableHead>信用等级</TableHead>
              <TableHead className="text-right">授信额度</TableHead>
              <TableHead>额度使用</TableHead>
              <TableHead>更新日期</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {companies.map((c) => (
              <TableRow key={c.name} className="hover:bg-muted/50">
                <TableCell className="font-medium">{c.name}</TableCell>
                <TableCell className="text-sm">{c.industry}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="font-bold">{c.score}</span>
                    <span className="text-xs text-muted-foreground">/100</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className={`${levelColor[c.level]} text-[10px]`}>{c.level}</Badge>
                </TableCell>
                <TableCell className="text-right font-semibold">{c.limit}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Progress value={c.usedPct} className="h-2 w-16" />
                    <span className="text-xs text-muted-foreground">{c.usedPct}%</span>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{c.updateDate}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm"><ShieldCheck className="h-4 w-4" /></Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
};

export default Credit;

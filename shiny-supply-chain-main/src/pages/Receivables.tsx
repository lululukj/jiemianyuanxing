import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Search, Download, FileText } from "lucide-react";

const receivables = [
  { id: "AR-20260401", debtor: "晋江安踏体育用品有限公司", creditor: "晋江市恒发鞋服有限公司", amount: "¥ 2,500,000", paid: "¥ 1,200,000", progress: 48, dueDate: "2026-06-30", age: "30天内", status: "正常" },
  { id: "AR-20260398", debtor: "三六一度(福建)体育用品有限公司", creditor: "福建晋江鞋服供应链有限公司", amount: "¥ 1,800,000", paid: "¥ 0", progress: 0, dueDate: "2026-05-15", age: "30-60天", status: "关注" },
  { id: "AR-20260395", debtor: "特步(晋江)鞋服有限公司", creditor: "晋江鞋材鞋底制造有限公司", amount: "¥ 3,200,000", paid: "¥ 3,200,000", progress: 100, dueDate: "2026-03-31", age: "已结清", status: "已结清" },
  { id: "AR-20260390", debtor: "晋江劲霸男装股份有限公司", creditor: "晋江纺织面料有限公司", amount: "¥ 950,000", paid: "¥ 200,000", progress: 21, dueDate: "2026-04-30", age: "60-90天", status: "预警" },
  { id: "AR-20260385", debtor: "晋江市童装产业园有限公司", creditor: "晋江童装织造有限公司", amount: "¥ 4,100,000", paid: "¥ 2,800,000", progress: 68, dueDate: "2026-07-15", age: "30天内", status: "正常" },
  { id: "AR-20260380", debtor: "福建晋江鞋服供应链有限公司", creditor: "晋江鞋材鞋底制造有限公司", amount: "¥ 1,600,000", paid: "¥ 0", progress: 0, dueDate: "2026-03-01", age: "90天以上", status: "逾期" },
];

const statusConfig: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  正常: "default", 关注: "outline", 预警: "secondary", 逾期: "destructive", 已结清: "default",
};

const Receivables = () => {
  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">应收账款</h1>
          <p className="text-sm text-muted-foreground">管理应收账款与账龄分析</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2"><Download className="h-4 w-4" /> 导出报表</Button>
          <Button className="gap-2"><FileText className="h-4 w-4" /> 登记账款</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
        {[
          { label: "账款总额", value: "¥ 2.8亿" },
          { label: "30天内", value: "¥ 1.2亿" },
          { label: "30-60天", value: "¥ 6,800万" },
          { label: "60-90天", value: "¥ 4,200万" },
          { label: "逾期金额", value: "¥ 3,500万" },
        ].map((s) => (
          <Card key={s.label} className="p-4 text-center">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="text-lg font-bold mt-1">{s.value}</p>
          </Card>
        ))}
      </div>

      <Card className="p-4">
        <div className="flex items-center gap-3">
          <Search className="h-4 w-4 text-muted-foreground" />
          <Input placeholder="搜索编号、债务人、债权人..." className="h-9 flex-1" />
        </div>
      </Card>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>账款编号</TableHead>
              <TableHead>债务人</TableHead>
              <TableHead>债权人</TableHead>
              <TableHead className="text-right">账款金额</TableHead>
              <TableHead>回款进度</TableHead>
              <TableHead>账龄</TableHead>
              <TableHead>到期日</TableHead>
              <TableHead>状态</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {receivables.map((r) => (
              <TableRow key={r.id} className="cursor-pointer hover:bg-muted/50">
                <TableCell className="font-mono text-xs">{r.id}</TableCell>
                <TableCell className="font-medium">{r.debtor}</TableCell>
                <TableCell>{r.creditor}</TableCell>
                <TableCell className="text-right font-semibold">{r.amount}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Progress value={r.progress} className="h-2 w-20" />
                    <span className="text-xs text-muted-foreground">{r.progress}%</span>
                  </div>
                </TableCell>
                <TableCell className="text-sm">{r.age}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{r.dueDate}</TableCell>
                <TableCell>
                  <Badge variant={statusConfig[r.status]} className="text-[10px]">{r.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
};

export default Receivables;

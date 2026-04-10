import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Search, ArrowUpRight, ArrowDownRight } from "lucide-react";

const transactions = [
  { id: "TXN-20260801", from: "平台资金池", to: "晋江市恒发鞋服有限公司", type: "放款", amount: "¥ 580,000", time: "2026-04-07 14:32", status: "成功" },
  { id: "TXN-20260800", from: "晋江安踏体育用品有限公司", to: "平台资金池", type: "还款", amount: "¥ 350,000", time: "2026-04-07 11:15", status: "成功" },
  { id: "TXN-20260799", from: "平台资金池", to: "三六一度(福建)体育用品有限公司", type: "放款", amount: "¥ 850,000", time: "2026-04-06 16:45", status: "处理中" },
  { id: "TXN-20260798", from: "特步(晋江)鞋服有限公司", to: "平台资金池", type: "还款", amount: "¥ 120,000", time: "2026-04-06 09:20", status: "成功" },
  { id: "TXN-20260797", from: "平台资金池", to: "福建晋江鞋服供应链有限公司", type: "放款", amount: "¥ 960,000", time: "2026-04-05 15:30", status: "成功" },
  { id: "TXN-20260796", from: "晋江劲霸男装股份有限公司", to: "平台资金池", type: "利息", amount: "¥ 45,000", time: "2026-04-05 10:00", status: "成功" },
  { id: "TXN-20260795", from: "平台资金池", to: "晋江鞋材鞋底制造有限公司", type: "放款", amount: "¥ 750,000", time: "2026-04-04 14:10", status: "失败" },
  { id: "TXN-20260794", from: "晋江市童装产业园有限公司", to: "平台资金池", type: "还款", amount: "¥ 500,000", time: "2026-04-04 08:55", status: "成功" },
];

const typeConfig: Record<string, { icon: typeof ArrowUpRight; color: string }> = {
  放款: { icon: ArrowUpRight, color: "text-destructive" },
  还款: { icon: ArrowDownRight, color: "text-success" },
  利息: { icon: ArrowDownRight, color: "text-info" },
};

const statusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  成功: "default", 处理中: "outline", 失败: "destructive",
};

const Transactions = () => {
  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="text-xl font-bold">交易记录</h1>
        <p className="text-sm text-muted-foreground">所有资金交易流水明细</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[
          { label: "今日交易笔数", value: "86" },
          { label: "今日放款", value: "¥ 2,580万" },
          { label: "今日还款", value: "¥ 1,920万" },
          { label: "今日利息", value: "¥ 156万" },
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
          <Input placeholder="搜索交易编号、交易方..." className="h-9 flex-1" />
        </div>
      </Card>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>交易编号</TableHead>
              <TableHead>类型</TableHead>
              <TableHead>付款方</TableHead>
              <TableHead>收款方</TableHead>
              <TableHead className="text-right">金额</TableHead>
              <TableHead>交易时间</TableHead>
              <TableHead>状态</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((t) => {
              const tc = typeConfig[t.type];
              return (
                <TableRow key={t.id} className="hover:bg-muted/50">
                  <TableCell className="font-mono text-xs">{t.id}</TableCell>
                  <TableCell>
                    <div className={`flex items-center gap-1 ${tc.color}`}>
                      <tc.icon className="h-3 w-3" />
                      <span className="text-sm font-medium">{t.type}</span>
                    </div>
                  </TableCell>
                  <TableCell>{t.from}</TableCell>
                  <TableCell>{t.to}</TableCell>
                  <TableCell className="text-right font-semibold">{t.amount}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{t.time}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[t.status]} className="text-[10px]">{t.status}</Badge>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
};

export default Transactions;

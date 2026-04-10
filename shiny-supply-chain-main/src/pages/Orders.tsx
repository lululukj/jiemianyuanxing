import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Search, Plus, Eye } from "lucide-react";

const orders = [
  { id: "ORD-20260501", buyer: "晋江安踏体育用品有限公司", seller: "晋江市恒发鞋服有限公司", product: "运动鞋成品", amount: "¥ 1,580,000", quantity: "5,000双", status: "已确认", date: "2026-04-07" },
  { id: "ORD-20260500", buyer: "三六一度(福建)体育用品有限公司", seller: "晋江鞋材鞋底制造有限公司", product: "鞋底与鞋材", amount: "¥ 920,000", quantity: "2,000套", status: "生产中", date: "2026-04-06" },
  { id: "ORD-20260499", buyer: "特步(晋江)鞋服有限公司", seller: "福建晋江鞋服供应链有限公司", product: "运动服装面料", amount: "¥ 3,200,000", quantity: "10万米", status: "已发货", date: "2026-04-05" },
  { id: "ORD-20260498", buyer: "晋江劲霸男装股份有限公司", seller: "晋江纺织面料有限公司", product: "男装成衣", amount: "¥ 450,000", quantity: "1批", status: "已完成", date: "2026-04-04" },
  { id: "ORD-20260497", buyer: "晋江市童装产业园有限公司", seller: "晋江童装织造有限公司", product: "童装成衣", amount: "¥ 680,000", quantity: "500箱", status: "待确认", date: "2026-04-03" },
  { id: "ORD-20260496", buyer: "福建晋江鞋服供应链有限公司", seller: "晋江鞋材鞋底制造有限公司", product: "鞋底模具", amount: "¥ 5,600,000", quantity: "20,000件", status: "已确认", date: "2026-04-02" },
];

const statusVariant: Record<string, "default" | "secondary" | "outline"> = {
  已确认: "default", 生产中: "outline", 已发货: "secondary", 已完成: "default", 待确认: "outline",
};

const Orders = () => {
  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">订单管理</h1>
          <p className="text-sm text-muted-foreground">供应链订单全流程管理</p>
        </div>
        <Button className="gap-2"><Plus className="h-4 w-4" /> 创建订单</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[
          { label: "本月订单", value: "328" },
          { label: "订单总额", value: "¥ 8,650万" },
          { label: "待确认", value: "45" },
          { label: "完成率", value: "92.3%" },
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
          <Input placeholder="搜索订单号、买方、卖方..." className="h-9 flex-1" />
        </div>
      </Card>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>订单编号</TableHead>
              <TableHead>买方</TableHead>
              <TableHead>卖方</TableHead>
              <TableHead>产品</TableHead>
              <TableHead>数量</TableHead>
              <TableHead className="text-right">金额</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>日期</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((o) => (
              <TableRow key={o.id} className="hover:bg-muted/50">
                <TableCell className="font-mono text-xs">{o.id}</TableCell>
                <TableCell className="font-medium">{o.buyer}</TableCell>
                <TableCell>{o.seller}</TableCell>
                <TableCell>{o.product}</TableCell>
                <TableCell className="text-sm">{o.quantity}</TableCell>
                <TableCell className="text-right font-semibold">{o.amount}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant[o.status]} className="text-[10px]">{o.status}</Badge>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{o.date}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm"><Eye className="h-4 w-4" /></Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
};

export default Orders;

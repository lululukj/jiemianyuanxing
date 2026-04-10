import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Search, Filter, Download } from "lucide-react";

const applications = [
  { id: "FIN-2026-0412", company: "晋江市恒发鞋服有限公司", type: "应收账款融资", amount: "¥ 580,000", rate: "6.5%", term: "90天", status: "审批中", date: "2026-04-07" },
  { id: "FIN-2026-0411", company: "晋江安踏体育用品有限公司", type: "订单融资", amount: "¥ 1,200,000", rate: "7.2%", term: "180天", status: "已通过", date: "2026-04-06" },
  { id: "FIN-2026-0410", company: "三六一度(福建)体育用品有限公司", type: "存货融资", amount: "¥ 850,000", rate: "6.8%", term: "120天", status: "待审核", date: "2026-04-05" },
  { id: "FIN-2026-0409", company: "特步(晋江)鞋服有限公司", type: "预付款融资", amount: "¥ 320,000", rate: "5.9%", term: "60天", status: "已放款", date: "2026-04-04" },
  { id: "FIN-2026-0408", company: "晋江劲霸男装股份有限公司", type: "应收账款融资", amount: "¥ 1,500,000", rate: "6.2%", term: "90天", status: "已拒绝", date: "2026-04-03" },
  { id: "FIN-2026-0407", company: "福建晋江鞋服供应链有限公司", type: "订单融资", amount: "¥ 960,000", rate: "7.0%", term: "120天", status: "已通过", date: "2026-04-02" },
  { id: "FIN-2026-0406", company: "晋江市童装产业园有限公司", type: "存货融资", amount: "¥ 2,100,000", rate: "6.5%", term: "180天", status: "审批中", date: "2026-04-01" },
  { id: "FIN-2026-0405", company: "晋江鞋材鞋底制造有限公司", type: "应收账款融资", amount: "¥ 750,000", rate: "6.0%", term: "90天", status: "已放款", date: "2026-03-31" },
];

const statusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  审批中: "outline",
  已通过: "default",
  待审核: "secondary",
  已放款: "default",
  已拒绝: "destructive",
};

const Financing = () => {
  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">融资申请</h1>
          <p className="text-sm text-muted-foreground">管理所有融资申请记录</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" /> 新建申请
        </Button>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[
          { label: "全部申请", value: "156", color: "text-foreground" },
          { label: "审批中", value: "32", color: "text-warning" },
          { label: "已通过", value: "89", color: "text-success" },
          { label: "已拒绝", value: "12", color: "text-destructive" },
        ].map((s) => (
          <Card key={s.label} className="p-4 text-center">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</p>
          </Card>
        ))}
      </div>

      {/* 筛选 */}
      <Card className="p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 flex-1 min-w-[200px]">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input placeholder="搜索编号、企业名称..." className="h-9" />
          </div>
          <Select>
            <SelectTrigger className="w-[140px] h-9">
              <SelectValue placeholder="融资类型" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部类型</SelectItem>
              <SelectItem value="receivable">应收账款融资</SelectItem>
              <SelectItem value="order">订单融资</SelectItem>
              <SelectItem value="inventory">存货融资</SelectItem>
              <SelectItem value="prepay">预付款融资</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-[120px] h-9">
              <SelectValue placeholder="状态" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部</SelectItem>
              <SelectItem value="pending">审批中</SelectItem>
              <SelectItem value="approved">已通过</SelectItem>
              <SelectItem value="rejected">已拒绝</SelectItem>
              <SelectItem value="disbursed">已放款</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" className="gap-1">
            <Filter className="h-3 w-3" /> 更多筛选
          </Button>
          <Button variant="outline" size="sm" className="gap-1 ml-auto">
            <Download className="h-3 w-3" /> 导出
          </Button>
        </div>
      </Card>

      {/* 表格 */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>申请编号</TableHead>
              <TableHead>企业名称</TableHead>
              <TableHead>融资类型</TableHead>
              <TableHead className="text-right">融资金额</TableHead>
              <TableHead>利率</TableHead>
              <TableHead>期限</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>申请日期</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {applications.map((app) => (
              <TableRow key={app.id} className="cursor-pointer hover:bg-muted/50">
                <TableCell className="font-mono text-xs">{app.id}</TableCell>
                <TableCell className="font-medium">{app.company}</TableCell>
                <TableCell className="text-sm">{app.type}</TableCell>
                <TableCell className="text-right font-semibold">{app.amount}</TableCell>
                <TableCell>{app.rate}</TableCell>
                <TableCell>{app.term}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant[app.status]} className="text-[10px]">
                    {app.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground text-sm">{app.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="flex items-center justify-between p-4 border-t">
          <p className="text-xs text-muted-foreground">共 156 条记录</p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled>上一页</Button>
            <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">1</Button>
            <Button variant="outline" size="sm">2</Button>
            <Button variant="outline" size="sm">3</Button>
            <Button variant="outline" size="sm">下一页</Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Financing;

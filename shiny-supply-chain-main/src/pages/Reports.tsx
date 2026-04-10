import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { Download, Calendar } from "lucide-react";

const monthlyOverview = [
  { month: "1月", 融资额: 4200, 还款额: 3800, 利润: 420 },
  { month: "2月", 融资额: 3800, 还款额: 3500, 利润: 380 },
  { month: "3月", 融资额: 5100, 还款额: 4200, 利润: 510 },
  { month: "4月", 融资额: 4800, 还款额: 4600, 利润: 480 },
  { month: "5月", 融资额: 6200, 还款额: 5100, 利润: 620 },
  { month: "6月", 融资额: 5800, 还款额: 5500, 利润: 580 },
];

const riskData = [
  { month: "1月", 逾期率: 2.1, 不良率: 0.8 },
  { month: "2月", 逾期率: 2.3, 不良率: 0.9 },
  { month: "3月", 逾期率: 1.8, 不良率: 0.7 },
  { month: "4月", 逾期率: 2.0, 不良率: 0.6 },
  { month: "5月", 逾期率: 1.5, 不良率: 0.5 },
  { month: "6月", 逾期率: 1.7, 不良率: 0.6 },
];

const industryData = [
  { name: "运动鞋服", 融资额: 8500, 企业数: 320 },
  { name: "休闲鞋服", 融资额: 6200, 企业数: 280 },
  { name: "童装", 融资额: 4800, 企业数: 150 },
  { name: "男装", 融资额: 5600, 企业数: 210 },
  { name: "面料辅料", 融资额: 3200, 企业数: 120 },
  { name: "鞋材鞋底", 融资额: 2800, 企业数: 90 },
];

const Reports = () => {
  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">数据报表</h1>
          <p className="text-sm text-muted-foreground">业务数据可视化分析</p>
        </div>
        <div className="flex gap-2">
          <Select defaultValue="2026">
            <SelectTrigger className="w-[100px] h-9"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="2026">2026年</SelectItem>
              <SelectItem value="2025">2025年</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="gap-2"><Download className="h-4 w-4" /> 导出报表</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[
          { label: "年度融资总额", value: "¥ 29.9亿" },
          { label: "年度利润", value: "¥ 2,990万" },
          { label: "平均逾期率", value: "1.9%" },
          { label: "客户增长", value: "+23.5%" },
        ].map((s) => (
          <Card key={s.label} className="p-4 text-center">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-bold mt-1">{s.value}</p>
          </Card>
        ))}
      </div>

      <Card className="p-5">
        <h3 className="text-sm font-semibold mb-1">业务概览</h3>
        <p className="text-xs text-muted-foreground mb-4">月度融资、还款与利润趋势（万元）</p>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={monthlyOverview}>
            <defs>
              <linearGradient id="gFinance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(215,80%,45%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(215,80%,45%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,15%,90%)" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Area type="monotone" dataKey="融资额" stroke="hsl(215,80%,45%)" fill="url(#gFinance)" strokeWidth={2} />
            <Area type="monotone" dataKey="还款额" stroke="hsl(145,65%,42%)" fill="transparent" strokeWidth={2} />
            <Area type="monotone" dataKey="利润" stroke="hsl(25,95%,55%)" fill="transparent" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="p-5">
          <h3 className="text-sm font-semibold mb-1">风险指标</h3>
          <p className="text-xs text-muted-foreground mb-4">逾期率与不良率趋势（%）</p>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={riskData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,15%,90%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="逾期率" stroke="hsl(25,95%,55%)" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="不良率" stroke="hsl(0,72%,51%)" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5">
          <h3 className="text-sm font-semibold mb-1">行业分布</h3>
          <p className="text-xs text-muted-foreground mb-4">各行业融资金额（万元）</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={industryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,15%,90%)" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="融资额" fill="hsl(215,80%,45%)" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
};

export default Reports;

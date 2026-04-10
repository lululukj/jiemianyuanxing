import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from "recharts";
import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp } from "lucide-react";

const fundFlow = [
  { month: "1月", 流入: 8200, 流出: 7500 },
  { month: "2月", 流入: 7800, 流出: 7200 },
  { month: "3月", 流入: 9500, 流出: 8800 },
  { month: "4月", 流入: 8900, 流出: 8100 },
  { month: "5月", 流入: 10200, 流出: 9500 },
  { month: "6月", 流入: 9800, 流出: 9200 },
];

const allocation = [
  { name: "应收账款池", value: 45 },
  { name: "订单融资池", value: 25 },
  { name: "风险准备金", value: 15 },
  { name: "流动储备", value: 15 },
];
const COLORS = ["hsl(215,80%,45%)", "hsl(25,95%,55%)", "hsl(145,65%,42%)", "hsl(205,85%,55%)"];

const Funds = () => {
  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="text-xl font-bold">资金管理</h1>
        <p className="text-sm text-muted-foreground">平台资金池与资金流向管理</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[
          { label: "资金池总额", value: "¥ 12.6亿", icon: Wallet, change: "+5.2%", up: true },
          { label: "本月流入", value: "¥ 9,800万", icon: ArrowUpRight, change: "+8.1%", up: true },
          { label: "本月流出", value: "¥ 9,200万", icon: ArrowDownRight, change: "+3.4%", up: false },
          { label: "资金利用率", value: "78.5%", icon: TrendingUp, change: "+2.1%", up: true },
        ].map((s) => (
          <Card key={s.label} className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <s.icon className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-2xl font-bold mt-2">{s.value}</p>
            <p className={`text-xs mt-1 ${s.up ? "text-success" : "text-destructive"}`}>{s.change} 较上月</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-5 lg:col-span-2">
          <h3 className="text-sm font-semibold mb-1">资金流向</h3>
          <p className="text-xs text-muted-foreground mb-4">近6个月资金流入流出（万元）</p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={fundFlow}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,15%,90%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="流入" fill="hsl(215,80%,45%)" radius={[4,4,0,0]} />
              <Bar dataKey="流出" fill="hsl(25,95%,55%)" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5">
          <h3 className="text-sm font-semibold mb-1">资金配置</h3>
          <p className="text-xs text-muted-foreground mb-4">各资金池占比</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={allocation} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={4} dataKey="value">
                {allocation.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {allocation.map((item, i) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-muted-foreground">{item.name}</span>
                </div>
                <span className="font-medium">{item.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Funds;

import { Card } from "@/components/ui/card";
import { BarChart3, TrendingUp, ShoppingCart, Users, DollarSign, Package } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

const monthlyData = [
  { month: "1月", sales: 4200, orders: 3100 },
  { month: "2月", sales: 3800, orders: 2800 },
  { month: "3月", sales: 5100, orders: 3900 },
  { month: "4月", sales: 4700, orders: 3600 },
  { month: "5月", sales: 5600, orders: 4200 },
  { month: "6月", sales: 6200, orders: 4800 },
];

const brandShare = [
  { name: "安踏", value: 28 },
  { name: "李宁", value: 22 },
  { name: "特步", value: 18 },
  { name: "361°", value: 15 },
  { name: "其他", value: 17 },
];

const COLORS = ["hsl(210, 80%, 45%)", "hsl(170, 60%, 42%)", "hsl(38, 92%, 50%)", "hsl(0, 72%, 55%)", "hsl(220, 16%, 70%)"];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-header">数据看板</h1>
        <p className="page-description">品牌经营核心数据概览</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { icon: DollarSign, label: "总销售额", value: "¥2.96亿", change: "+12.5%", color: "text-primary" },
          { icon: ShoppingCart, label: "总订单数", value: "185万", change: "+8.3%", color: "text-success" },
          { icon: Package, label: "在线品牌数", value: "128", change: "+5", color: "text-accent" },
          { icon: Users, label: "活跃用户", value: "456万", change: "+15.2%", color: "text-warning" },
        ].map((s, i) => (
          <Card key={i} className="stat-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">{s.label}</p>
                <p className="text-2xl font-bold mt-1">{s.value}</p>
                <p className={`text-xs mt-1 ${s.color}`}>{s.change}</p>
              </div>
              <s.icon className={`h-8 w-8 ${s.color} opacity-20`} />
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        <Card className="col-span-2 p-5">
          <h3 className="text-sm font-semibold mb-4">月度销售趋势（万元）</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 16%, 88%)" />
              <XAxis dataKey="month" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Bar dataKey="sales" fill="hsl(210, 80%, 45%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="orders" fill="hsl(170, 60%, 42%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5">
          <h3 className="text-sm font-semibold mb-4">品牌销售占比</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={brandShare} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                {brandShare.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 mt-2">
            {brandShare.map((b, i) => (
              <div key={b.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />{b.name}</div>
                <span>{b.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

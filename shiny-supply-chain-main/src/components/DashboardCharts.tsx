import { Card } from "@/components/ui/card";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const monthlyData = [
  { month: "1月", 融资额: 4200, 还款额: 3800 },
  { month: "2月", 融资额: 3800, 还款额: 3500 },
  { month: "3月", 融资额: 5100, 还款额: 4200 },
  { month: "4月", 融资额: 4800, 还款额: 4600 },
  { month: "5月", 融资额: 6200, 还款额: 5100 },
  { month: "6月", 融资额: 5800, 还款额: 5500 },
];

const productData = [
  { name: "应收账款融资", value: 42 },
  { name: "订单融资", value: 28 },
  { name: "存货融资", value: 18 },
  { name: "预付款融资", value: 12 },
];

const COLORS = [
  "hsl(215, 80%, 45%)",
  "hsl(25, 95%, 55%)",
  "hsl(145, 65%, 42%)",
  "hsl(205, 85%, 55%)",
];

const industryData = [
  { name: "运动鞋服", 金额: 8500 },
  { name: "休闲鞋服", 金额: 6200 },
  { name: "童装", 金额: 4800 },
  { name: "男装", 金额: 5600 },
  { name: "面料辅料", 金额: 3200 },
];

export function FinancingTrendChart() {
  return (
    <Card className="p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold">融资趋势</h3>
        <p className="text-xs text-muted-foreground">近6个月融资与还款趋势（万元）</p>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={monthlyData}>
          <defs>
            <linearGradient id="colorFinance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(215, 80%, 45%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(215, 80%, 45%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorRepay" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(145, 65%, 42%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(145, 65%, 42%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 90%)" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="融资额"
            stroke="hsl(215, 80%, 45%)"
            fillOpacity={1}
            fill="url(#colorFinance)"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="还款额"
            stroke="hsl(145, 65%, 42%)"
            fillOpacity={1}
            fill="url(#colorRepay)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}

export function ProductDistChart() {
  return (
    <Card className="p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold">产品分布</h3>
        <p className="text-xs text-muted-foreground">各融资产品占比</p>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={productData}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={4}
            dataKey="value"
          >
            {productData.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
      <div className="grid grid-cols-2 gap-2 mt-2">
        {productData.map((item, i) => (
          <div key={item.name} className="flex items-center gap-2 text-xs">
            <span
              className="h-2 w-2 rounded-full shrink-0"
              style={{ backgroundColor: COLORS[i] }}
            />
            <span className="text-muted-foreground truncate">{item.name}</span>
            <span className="font-medium ml-auto">{item.value}%</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function IndustryBarChart() {
  return (
    <Card className="p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold">行业分布</h3>
        <p className="text-xs text-muted-foreground">各行业融资金额（万元）</p>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={industryData} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 90%)" horizontal={false} />
          <XAxis type="number" tick={{ fontSize: 12 }} />
          <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} width={72} />
          <Tooltip />
          <Bar dataKey="金额" fill="hsl(215, 80%, 45%)" radius={[0, 4, 4, 0]} barSize={20} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}

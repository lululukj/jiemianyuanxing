import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus, MessageCircle, ThumbsUp, ThumbsDown } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const brandSentiment = [
  { brand: "安踏", positive: 78, neutral: 15, negative: 7, total: 12500, trend: "up" },
  { brand: "李宁", positive: 82, neutral: 12, negative: 6, total: 9800, trend: "up" },
  { brand: "特步", positive: 65, neutral: 20, negative: 15, total: 5600, trend: "down" },
  { brand: "361°", positive: 60, neutral: 18, negative: 22, total: 8900, trend: "down" },
];

const chartData = brandSentiment.map(b => ({ name: b.brand, 正面: b.positive, 中性: b.neutral, 负面: b.negative }));

export default function Sentiment() {
  return (
    <div className="space-y-6">
      <div><h1 className="page-header">舆情分品牌监控</h1><p className="page-description">监控各品牌在社交媒体和电商平台的舆情动态</p></div>

      <Card className="p-5">
        <h3 className="text-sm font-semibold mb-4">品牌舆情情感分布</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 16%, 88%)" />
            <XAxis type="number" domain={[0, 100]} fontSize={12} />
            <YAxis type="category" dataKey="name" fontSize={12} width={80} />
            <Tooltip />
            <Bar dataKey="正面" stackId="a" fill="hsl(152, 60%, 42%)" />
            <Bar dataKey="中性" stackId="a" fill="hsl(220, 16%, 70%)" />
            <Bar dataKey="负面" stackId="a" fill="hsl(0, 72%, 55%)" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        {brandSentiment.map((b) => (
          <Card key={b.brand} className="p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">{b.brand}</h3>
              <div className="flex items-center gap-1 text-sm">
                {b.trend === "up" ? <TrendingUp className="h-4 w-4 text-success" /> : <TrendingDown className="h-4 w-4 text-destructive" />}
                <span className="text-muted-foreground">{b.total.toLocaleString()} 条</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2"><ThumbsUp className="h-3 w-3 text-success" /><span className="text-xs w-8">正面</span><Progress value={b.positive} className="flex-1 h-2" /><span className="text-xs w-8">{b.positive}%</span></div>
              <div className="flex items-center gap-2"><Minus className="h-3 w-3 text-muted-foreground" /><span className="text-xs w-8">中性</span><Progress value={b.neutral} className="flex-1 h-2" /><span className="text-xs w-8">{b.neutral}%</span></div>
              <div className="flex items-center gap-2"><ThumbsDown className="h-3 w-3 text-destructive" /><span className="text-xs w-8">负面</span><Progress value={b.negative} className="flex-1 h-2" /><span className="text-xs w-8">{b.negative}%</span></div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

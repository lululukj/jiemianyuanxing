import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Heart, TrendingUp, TrendingDown, Minus } from "lucide-react";

const brands = [
  { name: "安踏", score: 92, sales: 95, quality: 90, compliance: 94, growth: 88, trend: "up" },
  { name: "李宁", score: 89, sales: 88, quality: 92, compliance: 91, growth: 85, trend: "up" },
  { name: "特步", score: 78, sales: 75, quality: 82, compliance: 80, growth: 72, trend: "stable" },
  { name: "361°", score: 74, sales: 80, quality: 70, compliance: 72, growth: 68, trend: "down" },
  { name: "匹克", score: 65, sales: 60, quality: 68, compliance: 70, growth: 58, trend: "down" },
];

const TrendIcon = ({ trend }: { trend: string }) => {
  if (trend === "up") return <TrendingUp className="h-4 w-4 text-success" />;
  if (trend === "down") return <TrendingDown className="h-4 w-4 text-destructive" />;
  return <Minus className="h-4 w-4 text-muted-foreground" />;
};

const scoreColor = (s: number) => s >= 85 ? "text-success" : s >= 70 ? "text-warning" : "text-destructive";

export default function Scorecard() {
  return (
    <div className="space-y-6">
      <div><h1 className="page-header">品牌健康度评分卡</h1><p className="page-description">多维度评估品牌经营健康状况</p></div>

      <div className="grid grid-cols-1 gap-4">
        {brands.map((b) => (
          <Card key={b.name} className="p-5">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3 min-w-[160px]">
                <div className={`h-12 w-12 rounded-full flex items-center justify-center border-2 ${b.score >= 85 ? "border-success" : b.score >= 70 ? "border-warning" : "border-destructive"}`}>
                  <span className={`text-lg font-bold ${scoreColor(b.score)}`}>{b.score}</span>
                </div>
                <div>
                  <p className="font-semibold">{b.name}</p>
                  <div className="flex items-center gap-1"><TrendIcon trend={b.trend} /><span className="text-xs text-muted-foreground">{b.trend === "up" ? "上升" : b.trend === "down" ? "下降" : "稳定"}</span></div>
                </div>
              </div>
              <div className="flex-1 grid grid-cols-4 gap-4">
                {[
                  { label: "销售表现", value: b.sales },
                  { label: "质量评分", value: b.quality },
                  { label: "合规指数", value: b.compliance },
                  { label: "增长潜力", value: b.growth },
                ].map((dim) => (
                  <div key={dim.label}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-muted-foreground">{dim.label}</span>
                      <span className={`text-xs font-medium ${scoreColor(dim.value)}`}>{dim.value}</span>
                    </div>
                    <Progress value={dim.value} className="h-2" />
                  </div>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle, AlertCircle, ArrowRight } from "lucide-react";

const recentApplications = [
  {
    id: "FIN-2026-0412",
    company: "晋江市恒发鞋服有限公司",
    type: "应收账款融资",
    amount: "¥ 580,000",
    status: "审批中",
    date: "2026-04-07",
  },
  {
    id: "FIN-2026-0411",
    company: "晋江安踏体育用品有限公司",
    type: "订单融资",
    amount: "¥ 1,200,000",
    status: "已通过",
    date: "2026-04-06",
  },
  {
    id: "FIN-2026-0410",
    company: "三六一度(福建)体育用品有限公司",
    type: "存货融资",
    amount: "¥ 850,000",
    status: "待审核",
    date: "2026-04-05",
  },
  {
    id: "FIN-2026-0409",
    company: "特步(晋江)鞋服有限公司",
    type: "预付款融资",
    amount: "¥ 320,000",
    status: "已放款",
    date: "2026-04-04",
  },
  {
    id: "FIN-2026-0408",
    company: "晋江劲霸男装股份有限公司",
    type: "应收账款融资",
    amount: "¥ 1,500,000",
    status: "已拒绝",
    date: "2026-04-03",
  },
];

const statusConfig: Record<string, { variant: "default" | "secondary" | "destructive" | "outline"; icon: typeof Clock }> = {
  审批中: { variant: "outline", icon: Clock },
  已通过: { variant: "default", icon: CheckCircle },
  待审核: { variant: "secondary", icon: AlertCircle },
  已放款: { variant: "default", icon: CheckCircle },
  已拒绝: { variant: "destructive", icon: AlertCircle },
};

export function RecentApplications() {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold">最近融资申请</h3>
          <p className="text-xs text-muted-foreground">近期业务动态</p>
        </div>
        <button className="flex items-center gap-1 text-xs text-primary hover:underline">
          查看全部 <ArrowRight className="h-3 w-3" />
        </button>
      </div>
      <div className="space-y-3">
        {recentApplications.map((app) => {
          const config = statusConfig[app.status];
          return (
            <div
              key={app.id}
              className="flex items-center justify-between py-3 border-b last:border-0"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-muted-foreground">{app.id}</span>
                  <Badge variant={config.variant} className="text-[10px] px-1.5 py-0">
                    {app.status}
                  </Badge>
                </div>
                <p className="text-sm font-medium mt-1 truncate">{app.company}</p>
                <p className="text-xs text-muted-foreground">{app.type} · {app.date}</p>
              </div>
              <div className="text-right shrink-0 ml-4">
                <p className="text-sm font-semibold">{app.amount}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

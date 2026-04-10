import { Card } from "@/components/ui/card";
import { AlertTriangle, Clock, CheckCircle2, Info } from "lucide-react";

const alerts = [
  {
    type: "warning",
    icon: AlertTriangle,
    title: "3笔融资即将到期",
    desc: "请及时处理到期还款，避免逾期",
    time: "10分钟前",
  },
  {
    type: "info",
    icon: Info,
    title: "新增供应商资质审核",
    desc: "晋江市恒发鞋服有限公司提交了新的资质材料",
    time: "30分钟前",
  },
  {
    type: "success",
    icon: CheckCircle2,
    title: "系统风控模型已更新",
    desc: "V3.2版本评分模型已生效",
    time: "1小时前",
  },
  {
    type: "warning",
    icon: Clock,
    title: "待审核申请积压",
    desc: "当前有12笔申请等待审核",
    time: "2小时前",
  },
];

const typeStyles: Record<string, string> = {
  warning: "bg-warning/10 text-warning",
  info: "bg-info/10 text-info",
  success: "bg-success/10 text-success",
};

export function AlertPanel() {
  return (
    <Card className="p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold">系统通知</h3>
        <p className="text-xs text-muted-foreground">重要提醒与系统消息</p>
      </div>
      <div className="space-y-3">
        {alerts.map((alert, i) => (
          <div key={i} className="flex gap-3 py-2">
            <div
              className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${typeStyles[alert.type]}`}
            >
              <alert.icon className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">{alert.title}</p>
              <p className="text-xs text-muted-foreground truncate">{alert.desc}</p>
            </div>
            <span className="text-[10px] text-muted-foreground whitespace-nowrap shrink-0">
              {alert.time}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}

import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Plus, Bell, CheckCircle } from "lucide-react";

const tasks = [
  { id: "T-001", title: "提交Q2营销计划", brand: "安踏", assignee: "张明", deadline: "2024-03-20", priority: "高", status: "进行中" },
  { id: "T-002", title: "更新品牌授权书", brand: "李宁", assignee: "李婷", deadline: "2024-03-18", priority: "高", status: "待处理" },
  { id: "T-003", title: "鞋服合规自查报告", brand: "特步", assignee: "王强", deadline: "2024-03-25", priority: "中", status: "待处理" },
  { id: "T-004", title: "年度合同条款确认", brand: "361°", assignee: "赵丽", deadline: "2024-03-30", priority: "中", status: "已完成" },
];

const priorityStyle: Record<string, string> = { "高": "status-badge-danger", "中": "status-badge-warning", "低": "status-badge-neutral" };
const statusStyle: Record<string, string> = { "进行中": "status-badge-info", "待处理": "status-badge-warning", "已完成": "status-badge-success" };

export default function Tasks() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="page-header">任务与合规通知</h1><p className="page-description">分配任务、发送合规通知，追踪完成情况</p></div>
        <Button><Plus className="h-4 w-4 mr-1" />创建任务</Button>
      </div>

      <Card>
        <Table>
          <TableHeader><TableRow><TableHead>编号</TableHead><TableHead>任务标题</TableHead><TableHead>品牌</TableHead><TableHead>负责人</TableHead><TableHead>截止日期</TableHead><TableHead>优先级</TableHead><TableHead>状态</TableHead><TableHead>操作</TableHead></TableRow></TableHeader>
          <TableBody>
            {tasks.map((t) => (
              <TableRow key={t.id}>
                <TableCell className="font-mono text-sm">{t.id}</TableCell>
                <TableCell className="font-medium">{t.title}</TableCell>
                <TableCell>{t.brand}</TableCell>
                <TableCell>{t.assignee}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{t.deadline}</TableCell>
                <TableCell><span className={priorityStyle[t.priority]}>{t.priority}</span></TableCell>
                <TableCell><span className={statusStyle[t.status]}>{t.status}</span></TableCell>
                <TableCell><div className="flex gap-1"><Button variant="ghost" size="sm"><Bell className="h-4 w-4" /></Button><Button variant="ghost" size="sm"><CheckCircle className="h-4 w-4" /></Button></div></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

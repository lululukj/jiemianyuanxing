import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Clock, ArrowRight } from "lucide-react";

const logs = [
  { time: "2024-03-15 14:30", brand: "安踏", field: "品牌等级", from: "A级", to: "S级", operator: "系统自动", reason: "季度评估达标" },
  { time: "2024-03-14 10:15", brand: "匹克", field: "合作状态", from: "活跃", to: "暂停", operator: "王审核员", reason: "合规率不达标" },
  { time: "2024-03-13 16:45", brand: "特步", field: "品类授权", from: "跑步装备", to: "跑步+户外", operator: "李经理", reason: "品类扩展申请" },
  { time: "2024-03-12 09:00", brand: "361°", field: "联系人", from: "张经理", to: "刘总监", operator: "品牌方提交", reason: "人事变动" },
  { time: "2024-03-11 11:30", brand: "李宁", field: "合同期限", from: "2024-06", to: "2025-06", operator: "陈经理", reason: "合同续签" },
];

export default function Changelog() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-header">品牌状态变更日志</h1>
        <p className="page-description">记录所有品牌信息、状态、权限等变更的完整审计日志</p>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>变更时间</TableHead>
              <TableHead>品牌</TableHead>
              <TableHead>变更字段</TableHead>
              <TableHead>变更内容</TableHead>
              <TableHead>操作人</TableHead>
              <TableHead>原因</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {logs.map((log, i) => (
              <TableRow key={i}>
                <TableCell className="text-sm text-muted-foreground"><div className="flex items-center gap-1"><Clock className="h-3 w-3" />{log.time}</div></TableCell>
                <TableCell className="font-medium">{log.brand}</TableCell>
                <TableCell>{log.field}</TableCell>
                <TableCell><div className="flex items-center gap-2 text-sm"><span className="text-muted-foreground">{log.from}</span><ArrowRight className="h-3 w-3" /><span className="font-medium">{log.to}</span></div></TableCell>
                <TableCell>{log.operator}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{log.reason}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

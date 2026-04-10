import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const queue = [
  { id: "RV20240409001", type: "商户进件", subject: "上海某某科技有限公司", submitter: "张三", wait: "2h", priority: "高" },
  { id: "RV20240409002", type: "额度调升", subject: "商户 MCH008821", submitter: "李四", wait: "45m", priority: "中" },
  { id: "RV20240409003", type: "跨境收款", subject: "订单 TXN7721001", submitter: "系统", wait: "15m", priority: "高" },
];

const ReviewCenterPage = () => (
  <AdminLayout>
    <PageHeader title="风控审核中心" description="集中处理进件、额度、跨境等需人工审核的风控事项">
      <Button size="sm">批量分配</Button>
    </PageHeader>
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6">
          <h3 className="font-medium mb-4">待审核队列</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>审核单号</TableHead>
                <TableHead>类型</TableHead>
                <TableHead>对象</TableHead>
                <TableHead>提交人</TableHead>
                <TableHead>等待时长</TableHead>
                <TableHead>优先级</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {queue.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-mono text-xs">{r.id}</TableCell>
                  <TableCell>{r.type}</TableCell>
                  <TableCell className="font-medium max-w-[200px] truncate">{r.subject}</TableCell>
                  <TableCell>{r.submitter}</TableCell>
                  <TableCell className="text-muted-foreground">{r.wait}</TableCell>
                  <TableCell>
                    <Badge variant={r.priority === "高" ? "destructive" : "secondary"}>{r.priority}</Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      审核
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  </AdminLayout>
);

export default ReviewCenterPage;

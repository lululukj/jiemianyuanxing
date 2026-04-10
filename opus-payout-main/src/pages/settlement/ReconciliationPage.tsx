import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const tasks = [
  { id: "REC001", date: "2024-04-01", channel: "微信支付", scope: "鞋服商户主力", platformCount: 45230, channelCount: 45230, diff: 0, status: "已对账", time: "2024-04-02 02:00:00" },
  { id: "REC002", date: "2024-04-01", channel: "支付宝", scope: "鞋服+展铺收款", platformCount: 32100, channelCount: 32098, diff: 2, status: "差异待处理", time: "2024-04-02 02:15:00" },
  { id: "REC003", date: "2024-04-01", channel: "银联", scope: "大额/B2B", platformCount: 12800, channelCount: 12800, diff: 0, status: "已对账", time: "2024-04-02 02:30:00" },
  { id: "REC004", date: "2024-04-01", channel: "跨境收单", scope: "荣发/新联等", platformCount: 1860, channelCount: 1860, diff: 0, status: "已对账", time: "2024-04-02 03:00:00" },
  { id: "REC005", date: "2024-03-31", channel: "支付宝", scope: "全商户", platformCount: 30200, channelCount: 30200, diff: 0, status: "已对账", time: "2024-04-01 02:15:00" },
];

const ReconciliationPage = () => (
  <AdminLayout>
    <PageHeader title="对账任务管理" description="按支付渠道对账，覆盖晋江鞋服产业商户交易流水">
      <Button size="sm">手动发起对账</Button>
    </PageHeader>
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>任务编号</TableHead>
              <TableHead>对账日期</TableHead>
              <TableHead>渠道</TableHead>
              <TableHead>业务范围</TableHead>
              <TableHead>平台笔数</TableHead>
              <TableHead>渠道笔数</TableHead>
              <TableHead>差异</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>执行时间</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.map((t) => (
              <TableRow key={t.id}>
                <TableCell className="font-mono text-xs">{t.id}</TableCell>
                <TableCell>{t.date}</TableCell>
                <TableCell>{t.channel}</TableCell>
                <TableCell className="text-sm text-muted-foreground max-w-[140px]">{t.scope}</TableCell>
                <TableCell>{t.platformCount.toLocaleString()}</TableCell>
                <TableCell>{t.channelCount.toLocaleString()}</TableCell>
                <TableCell className={t.diff > 0 ? "text-destructive font-medium" : ""}>{t.diff}</TableCell>
                <TableCell><Badge variant={t.status === "已对账" ? "default" : "destructive"}>{t.status}</Badge></TableCell>
                <TableCell className="text-xs text-muted-foreground">{t.time}</TableCell>
                <TableCell><Button variant="ghost" size="sm">详情</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default ReconciliationPage;

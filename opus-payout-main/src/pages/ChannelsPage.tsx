import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const channels = [
  { id: "CH001", name: "微信支付", provider: "财付通", type: "第三方", dailyLimit: "5000万", usage: 78, status: "正常", rate: "0.6%" },
  { id: "CH002", name: "支付宝", provider: "蚂蚁集团", type: "第三方", dailyLimit: "8000万", usage: 62, status: "正常", rate: "0.55%" },
  { id: "CH003", name: "银联快捷", provider: "银联", type: "银行卡", dailyLimit: "3000万", usage: 45, status: "正常", rate: "0.4%" },
  { id: "CH004", name: "网联代扣", provider: "网联", type: "代扣", dailyLimit: "2000万", usage: 33, status: "限流", rate: "0.35%" },
  { id: "CH005", name: "工商银行", provider: "ICBC", type: "网银", dailyLimit: "1000万", usage: 15, status: "维护", rate: "0.3%" },
  { id: "CH006", name: "招商银行", provider: "CMB", type: "网银", dailyLimit: "1500万", usage: 52, status: "正常", rate: "0.32%" },
];

const ChannelsPage = () => (
  <AdminLayout>
    <PageHeader title="资金渠道管理" description="管理支付渠道、费率与路由配置">
      <Button size="sm"><Plus className="h-4 w-4 mr-1" />新增渠道</Button>
    </PageHeader>

    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">渠道列表</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>编号</TableHead>
              <TableHead>渠道名称</TableHead>
              <TableHead>提供方</TableHead>
              <TableHead>类型</TableHead>
              <TableHead>日限额</TableHead>
              <TableHead>今日使用率</TableHead>
              <TableHead>费率</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {channels.map((ch) => (
              <TableRow key={ch.id}>
                <TableCell className="font-mono text-xs">{ch.id}</TableCell>
                <TableCell className="font-medium">{ch.name}</TableCell>
                <TableCell>{ch.provider}</TableCell>
                <TableCell><Badge variant="secondary">{ch.type}</Badge></TableCell>
                <TableCell>{ch.dailyLimit}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 min-w-[120px]">
                    <Progress value={ch.usage} className="h-2 flex-1" />
                    <span className="text-xs text-muted-foreground w-8">{ch.usage}%</span>
                  </div>
                </TableCell>
                <TableCell>{ch.rate}</TableCell>
                <TableCell>
                  <Badge variant={ch.status === "正常" ? "default" : ch.status === "限流" ? "secondary" : "destructive"}>
                    {ch.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm">配置</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default ChannelsPage;

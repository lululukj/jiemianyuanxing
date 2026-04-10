import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Navigation, AlertTriangle, MapPin } from "lucide-react";

const detections = [
  { brand: "安踏", product: "跑步鞋 C202 GT", authorizedPrice: "¥699", detectedPrice: "¥459", channel: "拼多多", seller: "XX鞋服店", region: "广东", time: "2024-03-15" },
  { brand: "李宁", product: "休闲板鞋", authorizedPrice: "¥399", detectedPrice: "¥259", channel: "淘宝C店", seller: "YY运动专营", region: "浙江", time: "2024-03-14" },
  { brand: "特步", product: "综训鞋", authorizedPrice: "¥299", detectedPrice: "¥189", channel: "社区团购", seller: "ZZ团长", region: "湖南", time: "2024-03-13" },
];

export default function Channel() {
  return (
    <div className="space-y-6">
      <div><h1 className="page-header">渠道窜货检测</h1><p className="page-description">监测各渠道价格异常与窜货行为</p></div>

      <Card>
        <Table>
          <TableHeader><TableRow><TableHead>品牌</TableHead><TableHead>商品</TableHead><TableHead>授权价</TableHead><TableHead>检测价</TableHead><TableHead>渠道</TableHead><TableHead>卖家</TableHead><TableHead>地区</TableHead><TableHead>检测时间</TableHead><TableHead>操作</TableHead></TableRow></TableHeader>
          <TableBody>
            {detections.map((d, i) => (
              <TableRow key={i}>
                <TableCell className="font-medium">{d.brand}</TableCell>
                <TableCell>{d.product}</TableCell>
                <TableCell>{d.authorizedPrice}</TableCell>
                <TableCell className="text-destructive font-bold">{d.detectedPrice}</TableCell>
                <TableCell>{d.channel}</TableCell>
                <TableCell>{d.seller}</TableCell>
                <TableCell><div className="flex items-center gap-1"><MapPin className="h-3 w-3" />{d.region}</div></TableCell>
                <TableCell className="text-sm text-muted-foreground">{d.time}</TableCell>
                <TableCell><Button variant="ghost" size="sm"><AlertTriangle className="h-4 w-4 mr-1" />处理</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GripVertical } from "lucide-react";

const paymentMethods = [
  { id: "wechat", name: "微信支付", enabled: true, default: true },
  { id: "alipay", name: "支付宝", enabled: true, default: false },
  { id: "unionpay", name: "银联支付", enabled: true, default: false },
  { id: "credit", name: "信用卡", enabled: false, default: false },
  { id: "debit", name: "借记卡", enabled: true, default: false },
];

const CheckoutConfigPage = () => (
  <AdminLayout>
    <PageHeader title="收银台配置" description="配置H5/PC收银台样式、支付方式与排序">
      <Button size="sm">保存配置</Button>
    </PageHeader>

    <Tabs defaultValue="h5">
      <TabsList>
        <TabsTrigger value="h5">H5收银台</TabsTrigger>
        <TabsTrigger value="pc">PC收银台</TabsTrigger>
      </TabsList>
      {(["h5", "pc"] as const).map((platform) => (
        <TabsContent key={platform} value={platform}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader><CardTitle className="text-base">收银台样式</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>主题色</Label>
                  <Select defaultValue="blue">
                    <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="blue">科技蓝</SelectItem>
                      <SelectItem value="green">清新绿</SelectItem>
                      <SelectItem value="red">中国红</SelectItem>
                      <SelectItem value="custom">自定义</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <Label>显示商户Logo</Label>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label>显示订单信息</Label>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label>自动跳转</Label>
                  <Switch />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="text-base">支付方式排序与默认项</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {paymentMethods.map((pm) => (
                    <div key={pm.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                        <span className="text-sm font-medium">{pm.name}</span>
                        {pm.default && <Badge variant="secondary" className="text-xs">默认</Badge>}
                      </div>
                      <Switch defaultChecked={pm.enabled} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  </AdminLayout>
);

export default CheckoutConfigPage;

import { AdminLayout } from "@/components/AdminLayout";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Upload } from "lucide-react";

const certs = [
  { id: "CERT001", channel: "微信支付", mchId: "1234567890", certType: "API证书", expiry: "2025-06-15", status: "有效", updated: "2024-01-10" },
  { id: "CERT002", channel: "微信支付", mchId: "1234567890", certType: "APIv3密钥", expiry: "-", status: "有效", updated: "2024-01-10" },
  { id: "CERT003", channel: "支付宝", mchId: "2088001234", certType: "应用公钥", expiry: "2025-12-31", status: "有效", updated: "2024-02-15" },
  { id: "CERT004", channel: "支付宝", mchId: "2088001234", certType: "支付宝公钥", expiry: "2025-12-31", status: "有效", updated: "2024-02-15" },
  { id: "CERT005", channel: "银联", mchId: "800001234", certType: "签名证书", expiry: "2024-05-01", status: "即将过期", updated: "2023-05-01" },
];

const CertificatesPage = () => (
  <AdminLayout>
    <PageHeader title="密钥证书管理" description="上传/更新渠道证书、密钥、配置商户号">
      <Button size="sm"><Upload className="h-4 w-4 mr-1" />上传证书</Button>
    </PageHeader>
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>编号</TableHead>
              <TableHead>渠道</TableHead>
              <TableHead>商户号</TableHead>
              <TableHead>证书类型</TableHead>
              <TableHead>过期时间</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>更新时间</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {certs.map((c) => (
              <TableRow key={c.id}>
                <TableCell className="font-mono text-xs">{c.id}</TableCell>
                <TableCell className="font-medium">{c.channel}</TableCell>
                <TableCell className="font-mono text-xs">{c.mchId}</TableCell>
                <TableCell>{c.certType}</TableCell>
                <TableCell className="text-xs">{c.expiry}</TableCell>
                <TableCell><Badge variant={c.status === "有效" ? "default" : "destructive"}>{c.status}</Badge></TableCell>
                <TableCell className="text-xs text-muted-foreground">{c.updated}</TableCell>
                <TableCell><Button variant="ghost" size="sm">更新</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </AdminLayout>
);

export default CertificatesPage;

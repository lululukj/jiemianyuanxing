import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Users, Plus, Search, Mail, Phone } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const contacts = [
  { name: "张明", brand: "安踏", role: "品牌总监", email: "zhang@example.com", phone: "138****5678", lastContact: "2024-03-15" },
  { name: "李婷", brand: "李宁", role: "商务经理", email: "li@example.com", phone: "139****1234", lastContact: "2024-03-14" },
  { name: "王强", brand: "特步", role: "渠道主管", email: "wang@example.com", phone: "137****9876", lastContact: "2024-03-10" },
  { name: "赵丽", brand: "361°", role: "运营总监", email: "zhao@example.com", phone: "136****5432", lastContact: "2024-03-08" },
];

export default function Contacts() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="page-header">品牌方联系人管理</h1><p className="page-description">管理各品牌方的联系人信息与沟通记录</p></div>
        <Button><Plus className="h-4 w-4 mr-1" />添加联系人</Button>
      </div>

      <Card className="p-4">
        <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input placeholder="搜索联系人..." className="pl-9" /></div>
      </Card>

      <Card>
        <Table>
          <TableHeader><TableRow><TableHead>姓名</TableHead><TableHead>品牌</TableHead><TableHead>职务</TableHead><TableHead>邮箱</TableHead><TableHead>电话</TableHead><TableHead>最近联系</TableHead></TableRow></TableHeader>
          <TableBody>
            {contacts.map((c) => (
              <TableRow key={c.name}>
                <TableCell><div className="flex items-center gap-2"><Avatar className="h-8 w-8"><AvatarFallback className="bg-primary/10 text-primary text-xs">{c.name[0]}</AvatarFallback></Avatar><span className="font-medium">{c.name}</span></div></TableCell>
                <TableCell>{c.brand}</TableCell>
                <TableCell>{c.role}</TableCell>
                <TableCell className="text-sm"><div className="flex items-center gap-1"><Mail className="h-3 w-3" />{c.email}</div></TableCell>
                <TableCell className="text-sm"><div className="flex items-center gap-1"><Phone className="h-3 w-3" />{c.phone}</div></TableCell>
                <TableCell className="text-sm text-muted-foreground">{c.lastContact}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

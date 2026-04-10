import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, Package, Search } from "lucide-react";

type ProductRow = {
  sku: string;
  name: string;
  brand: string;
  regNo: string;
  tmClass: string;
  licensee: string;
  channels: string;
  validTo: string;
  status: "有效" | "即将到期" | "已冻结";
};

const products: ProductRow[] = [
  {
    sku: "AT-2024-RUN-001",
    name: "C202 GT 竞速跑鞋",
    brand: "安踏",
    regNo: "第 12345678 号",
    tmClass: "第 25 类",
    licensee: "华东某体育用品有限公司",
    channels: "天猫旗舰店、京东自营",
    validTo: "2025-12-31",
    status: "有效",
  },
  {
    sku: "LN-板鞋-A12",
    name: "复古文化板鞋",
    brand: "李宁",
    regNo: "第 23456789 号",
    tmClass: "第 25 类",
    licensee: "华南某商贸中心",
    channels: "指定线下专柜",
    validTo: "2024-05-20",
    status: "即将到期",
  },
  {
    sku: "TB-综训-88",
    name: "男子综训鞋",
    brand: "特步",
    regNo: "第 34567890 号",
    tmClass: "第 25 类",
    licensee: "某电商运营服务商",
    channels: "拼多多（报备价）",
    validTo: "2026-03-01",
    status: "有效",
  },
  {
    sku: "361-跑鞋-PRO",
    name: "碳板跑步鞋",
    brand: "361°",
    regNo: "第 45678901 号",
    tmClass: "第 25 类",
    licensee: "西北某经销联合体",
    channels: "抖音旗舰店",
    validTo: "2024-02-01",
    status: "已冻结",
  },
];

const statusClass: Record<ProductRow["status"], string> = {
  有效: "status-badge-success",
  即将到期: "status-badge-warning",
  已冻结: "status-badge-danger",
};

export default function AuthorizedProducts() {
  const [q, setQ] = useState("");
  const [brandFilter, setBrandFilter] = useState<string>("all");

  const brands = useMemo(() => {
    const s = new Set(products.map((p) => p.brand));
    return Array.from(s);
  }, []);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchBrand = brandFilter === "all" || p.brand === brandFilter;
      const qq = q.trim().toLowerCase();
      const matchQ =
        !qq ||
        p.sku.toLowerCase().includes(qq) ||
        p.name.toLowerCase().includes(qq) ||
        p.licensee.toLowerCase().includes(qq);
      return matchBrand && matchQ;
    });
  }, [q, brandFilter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-header">已授权商品列表</h1>
        <p className="page-description">
          备案在授权范围内的 SKU：关联商标注册号、被授权方与渠道；支持按状态筛选与导出。
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="stat-card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
              <Package className="h-5 w-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold">{products.filter((p) => p.status === "有效").length}</p>
              <p className="text-xs text-muted-foreground">有效授权 SKU</p>
            </div>
          </div>
        </Card>
        <Card className="stat-card">
          <div>
            <p className="text-2xl font-bold">{products.filter((p) => p.status === "即将到期").length}</p>
            <p className="text-xs text-muted-foreground">即将到期（90 天内）</p>
          </div>
        </Card>
        <Card className="stat-card">
          <div>
            <p className="text-2xl font-bold">{products.filter((p) => p.status === "已冻结").length}</p>
            <p className="text-xs text-muted-foreground">已冻结 / 待续授权</p>
          </div>
        </Card>
      </div>

      <Card className="p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="SKU、商品名、被授权方..."
              className="pl-9"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <Select value={brandFilter} onValueChange={setBrandFilter}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="品牌" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部品牌</SelectItem>
              {brands.map((b) => (
                <SelectItem key={b} value={b}>
                  {b}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            导出 Excel
          </Button>
        </div>
      </Card>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>SKU</TableHead>
              <TableHead>商品名称</TableHead>
              <TableHead>品牌</TableHead>
              <TableHead>商标注册号</TableHead>
              <TableHead>类目</TableHead>
              <TableHead>被授权方</TableHead>
              <TableHead>授权渠道</TableHead>
              <TableHead>授权到期</TableHead>
              <TableHead>状态</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((row) => (
              <TableRow key={row.sku}>
                <TableCell className="font-mono text-sm">{row.sku}</TableCell>
                <TableCell className="font-medium">{row.name}</TableCell>
                <TableCell>{row.brand}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{row.regNo}</TableCell>
                <TableCell>{row.tmClass}</TableCell>
                <TableCell className="max-w-[180px] truncate" title={row.licensee}>
                  {row.licensee}
                </TableCell>
                <TableCell className="text-sm max-w-[200px]">{row.channels}</TableCell>
                <TableCell className="text-sm">{row.validTo}</TableCell>
                <TableCell>
                  <span className={statusClass[row.status]}>{row.status}</span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

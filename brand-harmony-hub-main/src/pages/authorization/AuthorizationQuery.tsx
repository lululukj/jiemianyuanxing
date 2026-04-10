import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Database, Search } from "lucide-react";

const applications = [
  { id: "TM-AUTH-2024-018", brand: "安踏", licensee: "华东某体育用品有限公司", status: "待审核", date: "2024-03-15" },
  { id: "TM-AUTH-2024-010", brand: "361°", licensee: "西北某经销联合体", status: "已通过", date: "2024-03-10" },
];

const skus = [
  { sku: "AT-2024-RUN-001", name: "C202 GT 竞速跑鞋", brand: "安踏", validTo: "2025-12-31" },
  { sku: "LN-板鞋-A12", name: "复古文化板鞋", brand: "李宁", validTo: "2024-05-20" },
];

const monitors = [
  { time: "2024-03-15 14:22", brand: "安踏", sku: "AT-2024-RUN-001", summary: "未授权店铺使用同款主图与商标" },
  { time: "2024-03-14 17:40", brand: "特步", sku: "TB-综训-88", summary: "售价低于报备最低价" },
];

export default function AuthorizationQuery() {
  const [keyword, setKeyword] = useState("");

  const filterRows = <T extends Record<string, string>>(rows: T[]) =>
    rows.filter((r) =>
      Object.values(r).some((v) => v.toLowerCase().includes(keyword.trim().toLowerCase())),
    );

  const appResults = useMemo(() => filterRows(applications), [keyword]);
  const skuResults = useMemo(() => filterRows(skus), [keyword]);
  const monResults = useMemo(() => filterRows(monitors), [keyword]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-header">授权数据查询</h1>
        <p className="page-description">
          统一检索授权申请、已备案商品与监控命中记录；支持关键字跨字段匹配（演示数据）。
        </p>
      </div>

      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-4 items-end">
          <div className="flex-1 space-y-2 w-full">
            <Label htmlFor="kw">关键字</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="kw"
                className="pl-9"
                placeholder="申请编号、品牌、SKU、被授权方、摘要..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
          </div>
          <Button type="button" variant="secondary" className="shrink-0">
            <Database className="h-4 w-4 mr-2" />
            查询
          </Button>
        </div>
      </Card>

      <Tabs defaultValue="applications" className="w-full">
        <TabsList className="flex-wrap h-auto gap-1">
          <TabsTrigger value="applications">授权申请</TabsTrigger>
          <TabsTrigger value="products">已授权商品</TabsTrigger>
          <TabsTrigger value="monitoring">监控记录</TabsTrigger>
        </TabsList>

        <TabsContent value="applications" className="mt-4">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>申请编号</TableHead>
                  <TableHead>品牌</TableHead>
                  <TableHead>被授权方</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>日期</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {appResults.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="font-mono text-sm">{r.id}</TableCell>
                    <TableCell className="font-medium">{r.brand}</TableCell>
                    <TableCell>{r.licensee}</TableCell>
                    <TableCell>
                      <span
                        className={
                          r.status === "已通过" ? "status-badge-success" : "status-badge-warning"
                        }
                      >
                        {r.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">{r.date}</TableCell>
                  </TableRow>
                ))}
                {appResults.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                      无匹配记录
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="products" className="mt-4">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>SKU</TableHead>
                  <TableHead>商品名称</TableHead>
                  <TableHead>品牌</TableHead>
                  <TableHead>授权到期</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {skuResults.map((r) => (
                  <TableRow key={r.sku}>
                    <TableCell className="font-mono text-sm">{r.sku}</TableCell>
                    <TableCell>{r.name}</TableCell>
                    <TableCell className="font-medium">{r.brand}</TableCell>
                    <TableCell>{r.validTo}</TableCell>
                  </TableRow>
                ))}
                {skuResults.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                      无匹配记录
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="monitoring" className="mt-4">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>时间</TableHead>
                  <TableHead>品牌</TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead>摘要</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {monResults.map((r, i) => (
                  <TableRow key={i}>
                    <TableCell className="text-sm text-muted-foreground whitespace-nowrap">{r.time}</TableCell>
                    <TableCell className="font-medium">{r.brand}</TableCell>
                    <TableCell className="font-mono text-sm">{r.sku}</TableCell>
                    <TableCell>{r.summary}</TableCell>
                  </TableRow>
                ))}
                {monResults.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                      无匹配记录
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Upload, Image, FileText, Film, Download, Grid, List } from "lucide-react";

const assets = [
  { name: "安踏-品牌LOGO", brand: "安踏", type: "图片", format: "PNG", size: "2.4MB", updated: "2024-03-10" },
  { name: "李宁-鞋款主图套装", brand: "李宁", type: "图片", format: "PSD", size: "45MB", updated: "2024-03-08" },
  { name: "特步-品牌宣传片", brand: "特步", type: "视频", format: "MP4", size: "128MB", updated: "2024-03-05" },
  { name: "361°-详情页模板", brand: "361°", type: "文档", format: "AI", size: "18MB", updated: "2024-03-01" },
  { name: "安踏-春季鞋服海报", brand: "安踏", type: "图片", format: "JPG", size: "5.6MB", updated: "2024-02-28" },
  { name: "李宁-VI色彩规范", brand: "李宁", type: "文档", format: "PDF", size: "3.2MB", updated: "2024-02-25" },
];

const iconMap: Record<string, typeof Image> = { "图片": Image, "视频": Film, "文档": FileText };

export default function Assets() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-header">品牌素材资产库</h1>
          <p className="page-description">集中管理品牌LOGO、产品图片、宣传视频等素材资产</p>
        </div>
        <Button><Upload className="h-4 w-4 mr-1" />上传素材</Button>
      </div>

      <Card className="p-4">
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="搜索素材名称..." className="pl-9" />
          </div>
          <Select><SelectTrigger className="w-[120px]"><SelectValue placeholder="品牌" /></SelectTrigger><SelectContent><SelectItem value="all">全部品牌</SelectItem></SelectContent></Select>
          <Select><SelectTrigger className="w-[120px]"><SelectValue placeholder="类型" /></SelectTrigger><SelectContent><SelectItem value="image">图片</SelectItem><SelectItem value="video">视频</SelectItem><SelectItem value="doc">文档</SelectItem></SelectContent></Select>
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-4">
        {assets.map((a) => {
          const Icon = iconMap[a.type] || FileText;
          return (
            <Card key={a.name} className="p-4 hover:shadow-md transition-shadow cursor-pointer">
              <div className="h-32 bg-muted rounded-lg flex items-center justify-center mb-3">
                <Icon className="h-12 w-12 text-muted-foreground" />
              </div>
              <h3 className="text-sm font-medium truncate">{a.name}</h3>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-muted-foreground">{a.brand} · {a.format} · {a.size}</span>
                <Button variant="ghost" size="sm"><Download className="h-3 w-3" /></Button>
              </div>
              <p className="text-xs text-muted-foreground mt-1">{a.updated}</p>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

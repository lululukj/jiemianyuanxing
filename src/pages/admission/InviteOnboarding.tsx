import { useMemo, useState } from "react";
import QRCode from "react-qr-code";
import { toast } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Copy, Link2, Settings2 } from "lucide-react";

export type FormFieldKind = "text" | "tel" | "email" | "textarea" | "file" | "select";

export interface OnboardingFormFieldDef {
  id: string;
  label: string;
  group: string;
  kind: FormFieldKind;
  placeholder?: string;
  selectOptions?: string[];
}

/** 品牌入驻常见字段，默认大部分开启 */
export const ONBOARDING_FORM_FIELDS: OnboardingFormFieldDef[] = [
  { id: "brand_cn", group: "品牌基础信息", label: "品牌中文名称", kind: "text", placeholder: "与商标注册证一致" },
  { id: "brand_en", group: "品牌基础信息", label: "品牌英文名称", kind: "text", placeholder: "选填" },
  { id: "company_name", group: "品牌基础信息", label: "公司全称", kind: "text", placeholder: "营业执照主体名称" },
  { id: "credit_code", group: "主体资质", label: "统一社会信用代码", kind: "text", placeholder: "18 位" },
  { id: "legal_rep", group: "主体资质", label: "法定代表人", kind: "text" },
  { id: "reg_capital", group: "主体资质", label: "注册资本", kind: "text", placeholder: "万元" },
  { id: "reg_address", group: "主体资质", label: "注册地址", kind: "textarea", placeholder: "与证照一致" },
  { id: "business_license", group: "主体资质", label: "营业执照", kind: "file" },
  { id: "category", group: "经营信息", label: "主营类目", kind: "select", selectOptions: ["运动休闲", "跑步装备", "户外鞋服", "童装鞋服", "商务鞋服", "潮流鞋服", "其他"] },
  { id: "sales_channel", group: "经营信息", label: "主要销售渠道", kind: "textarea", placeholder: "如：天猫、京东、线下专柜等" },
  { id: "sales_scale", group: "经营信息", label: "预计年销售额/合作规模", kind: "text" },
  { id: "trademark_no", group: "品牌资质", label: "商标注册号", kind: "text" },
  { id: "trademark_cert", group: "品牌资质", label: "商标注册证", kind: "file" },
  { id: "brand_auth", group: "品牌资质", label: "品牌授权书（非品牌方直签时）", kind: "file" },
  { id: "quality_report", group: "品牌资质", label: "质检/检测报告（类目需要时）", kind: "file" },
  { id: "contact_name", group: "联系与授权", label: "联系人姓名", kind: "text" },
  { id: "contact_phone", group: "联系与授权", label: "联系电话", kind: "tel" },
  { id: "contact_email", group: "联系与授权", label: "联系邮箱", kind: "email" },
  { id: "contact_title", group: "联系与授权", label: "职务", kind: "text" },
  { id: "intro", group: "其他", label: "品牌简介", kind: "textarea", placeholder: "品牌故事、定位等" },
  { id: "other_docs", group: "其他", label: "其他补充材料", kind: "file" },
];

const defaultEnabled = (): Record<string, boolean> => {
  const m: Record<string, boolean> = {};
  for (const f of ONBOARDING_FORM_FIELDS) {
    m[f.id] = f.id !== "other_docs" && f.id !== "quality_report";
  }
  return m;
};

function PreviewField({
  field,
}: {
  field: OnboardingFormFieldDef;
}) {
  const common = "pointer-events-none opacity-90";
  if (field.kind === "textarea") {
    return <Textarea placeholder={field.placeholder} className={common} rows={3} readOnly disabled />;
  }
  if (field.kind === "file") {
    return (
      <div className="rounded-md border border-dashed border-input bg-muted/30 px-3 py-6 text-center text-sm text-muted-foreground">
        点击上传文件（预览）
      </div>
    );
  }
  if (field.kind === "select") {
    return (
      <Input
        className={common}
        readOnly
        disabled
        placeholder={field.selectOptions?.length ? `请选择（如：${field.selectOptions[0]}…）` : `请选择${field.label}`}
      />
    );
  }
  return (
    <Input
      type={field.kind === "tel" ? "tel" : field.kind === "email" ? "email" : "text"}
      placeholder={field.placeholder}
      className={common}
      readOnly
      disabled
    />
  );
}

function FormPreviewContent({
  groupedVisible,
  visibleFields,
  emptyMessage,
  groupTitleClassName,
}: {
  groupedVisible: { group: string; fields: OnboardingFormFieldDef[] }[];
  visibleFields: OnboardingFormFieldDef[];
  emptyMessage: string;
  groupTitleClassName: string;
}) {
  return (
    <div className="space-y-6 pb-2">
      {groupedVisible.map(({ group: groupName, fields: shown }, idx) => (
        <div key={groupName}>
          <h4 className={groupTitleClassName}>{groupName}</h4>
          <div className="space-y-4">
            {shown.map((field) => (
              <div key={field.id} className="space-y-1.5">
                <Label className="text-muted-foreground text-sm">
                  {field.label}
                  <span className="text-destructive ml-0.5">*</span>
                </Label>
                <PreviewField field={field} />
              </div>
            ))}
          </div>
          {idx < groupedVisible.length - 1 && <Separator className="mt-6" />}
        </div>
      ))}
      {visibleFields.length === 0 && (
        <p className="text-sm text-muted-foreground py-8 text-center">{emptyMessage}</p>
      )}
    </div>
  );
}

export default function InviteOnboarding() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [enabled, setEnabled] = useState<Record<string, boolean>>(defaultEnabled);

  const inviteUrl = useMemo(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    return `${origin}/invite/brand?token=qx_inv_${Date.now().toString(36)}`;
  }, []);

  const groups = useMemo(() => {
    const g = new Map<string, OnboardingFormFieldDef[]>();
    for (const f of ONBOARDING_FORM_FIELDS) {
      if (!g.has(f.group)) g.set(f.group, []);
      g.get(f.group)!.push(f);
    }
    return g;
  }, []);

  const visibleFields = useMemo(
    () => ONBOARDING_FORM_FIELDS.filter((f) => enabled[f.id]),
    [enabled],
  );

  const groupedVisible = useMemo(() => {
    const rows: { group: string; fields: OnboardingFormFieldDef[] }[] = [];
    for (const [name, fs] of groups) {
      const shown = fs.filter((f) => enabled[f.id]);
      if (shown.length) rows.push({ group: name, fields: shown });
    }
    return rows;
  }, [groups, enabled]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      toast.success("链接已复制到剪贴板");
    } catch {
      toast.error("复制失败，请手动选择链接复制");
    }
  };

  const toggleField = (id: string, checked: boolean) => {
    setEnabled((prev) => ({ ...prev, [id]: checked }));
  };

  const resetDefaults = () => setEnabled(defaultEnabled());

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-header">邀请入驻</h1>
        <p className="page-description">
          左侧生成分享链接与二维码；右侧为品牌方将看到的表单预览。字段勾选请在「申请设置」中完成，弹窗内也可同步预览。
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
        <div className="space-y-6">
          <Card className="border-border/80 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Link2 className="h-5 w-5 text-primary" />
                分享邀请
              </CardTitle>
              <CardDescription>复制链接或扫码分享给品牌方，链接含一次性校验参数（示例为前端模拟）。</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Label>邀请链接</Label>
                <div className="flex gap-2">
                  <Input readOnly value={inviteUrl} className="font-mono text-xs sm:text-sm" />
                  <Button type="button" variant="secondary" className="shrink-0" onClick={copyLink}>
                    <Copy className="h-4 w-4 mr-1" />
                    复制
                  </Button>
                </div>
              </div>
              <div className="flex flex-col items-center gap-3 rounded-lg bg-muted/40 p-6">
                <p className="text-sm text-muted-foreground">扫码打开邀请页</p>
                <div className="rounded-lg bg-white p-3 shadow-sm">
                  <QRCode value={inviteUrl} size={180} level="M" />
                </div>
                <p className="text-xs text-center text-muted-foreground max-w-xs">
                  请通过官方渠道分享，勿泄露给非合作方。
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-wrap items-center gap-3">
            <Button type="button" size="lg" onClick={() => setSettingsOpen(true)} className="gap-2">
              <Settings2 className="h-4 w-4" />
              申请设置
            </Button>
            <span className="text-sm text-muted-foreground">当前已启用 {visibleFields.length} 个表单项</span>
          </div>
        </div>

        <Card className="border-border/80 shadow-sm min-h-[420px]">
          <CardHeader>
            <CardTitle className="text-lg">表单预览</CardTitle>
            <CardDescription>品牌方在邀请页将看到以下字段（仅展示已勾选的表单项）。</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[min(520px,calc(100vh-280px))] pr-4">
              <FormPreviewContent
                groupedVisible={groupedVisible}
                visibleFields={visibleFields}
                emptyMessage='尚未启用任何字段，请点击「申请设置」进行配置。'
                groupTitleClassName="text-sm font-semibold text-foreground mb-3"
              />
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] flex flex-col gap-0 overflow-hidden p-0 sm:max-w-3xl">
          <DialogHeader className="shrink-0 px-6 pt-6 pb-2">
            <DialogTitle>申请设置</DialogTitle>
            <DialogDescription>
              勾选需要品牌方填写的项目，下方为对方将看到的表单预览；完成后点击「完成」关闭窗口。
            </DialogDescription>
          </DialogHeader>
          <div className="max-h-[calc(90vh-11rem)] overflow-y-auto overscroll-contain px-6 [scrollbar-gutter:stable]">
            <div className="space-y-8 pb-4">
              <section>
                <h3 className="text-sm font-semibold text-foreground mb-4">字段与内容</h3>
                <div className="space-y-6">
                  {Array.from(groups.entries()).map(([groupName, fields]) => (
                    <div key={groupName}>
                      <p className="text-sm font-medium text-muted-foreground mb-3">{groupName}</p>
                      <div className="space-y-3">
                        {fields.map((field) => (
                          <div key={field.id} className="flex items-start gap-3 rounded-md border border-border/60 p-3">
                            <Checkbox
                              id={`field-${field.id}`}
                              checked={enabled[field.id] ?? false}
                              onCheckedChange={(v) => toggleField(field.id, v === true)}
                              className="mt-0.5"
                            />
                            <label htmlFor={`field-${field.id}`} className="text-sm leading-snug cursor-pointer flex-1">
                              <span className="font-medium">{field.label}</span>
                              <span className="block text-xs text-muted-foreground mt-0.5">
                                {field.kind === "file" ? "文件上传" : field.kind === "select" ? "下拉选择" : "文本"}
                              </span>
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <Separator />

              <section>
                <h3 className="text-sm font-semibold text-foreground mb-1">表单预览</h3>
                <p className="text-xs text-muted-foreground mb-4">品牌方在邀请页将看到与下方一致的表单结构（仅含已勾选字段）。</p>
                <div className="rounded-lg border border-dashed border-border bg-muted/20 p-4">
                  <FormPreviewContent
                    groupedVisible={groupedVisible}
                    visibleFields={visibleFields}
                    emptyMessage="请在上文至少勾选一项字段。"
                    groupTitleClassName="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3"
                  />
                </div>
              </section>
            </div>
          </div>
          <DialogFooter className="shrink-0 border-t px-6 py-4 gap-2 sm:gap-2 flex-row justify-between sm:justify-between">
            <Button type="button" variant="outline" onClick={resetDefaults}>
              恢复默认
            </Button>
            <Button type="button" onClick={() => setSettingsOpen(false)}>
              完成
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

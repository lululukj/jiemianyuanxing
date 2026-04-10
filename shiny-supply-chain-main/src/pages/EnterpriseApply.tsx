import { Card } from "@/components/ui/card";
import { Building2 } from "lucide-react";
import { useSearchParams } from "react-router-dom";

/** 对外分享链接打开的入驻入口（无后台侧栏布局） */
const EnterpriseApply = () => {
  const [params] = useSearchParams();
  const invite = params.get("invite");

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/40 p-6">
      <Card className="w-full max-w-lg p-8 space-y-4 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center shrink-0">
            <Building2 className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold">企业入驻申请</h1>
            <p className="text-sm text-muted-foreground">群兴供应商金融系统</p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          您通过邀请链接访问本页面。请向业务对接人索取完整申请流程，或在此预留入口后续对接企业信息填报。
        </p>
        {invite && (
          <p className="text-xs text-muted-foreground font-mono bg-muted/50 rounded-md px-3 py-2 break-all">
            邀请编号：{invite}
          </p>
        )}
      </Card>
    </div>
  );
};

export default EnterpriseApply;

import { PageFrame } from "@/components/page-frame";

export default function ReceiptConsoleSettingsPage() {
  return (
    <PageFrame
      title="系统配置"
      description="仓单侧规则：质检项模板、估价参数、状态机节点、与仓库/拍卖系统对接开关（占位）。"
      wide
    >
      <ul className="list-inside list-disc space-y-2 text-sm text-slate-600">
        <li>质检项与抽样规则</li>
        <li>估价模型参数与人工复核阈值</li>
        <li>仓单状态与通知模板</li>
        <li>接口白名单与密钥轮换</li>
      </ul>
    </PageFrame>
  );
}

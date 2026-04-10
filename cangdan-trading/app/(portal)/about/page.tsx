import { PageFrame } from "@/components/page-frame";

export default function AboutPage() {
  return (
    <PageFrame
      title="关于与合规公示"
      description="主体资质、风险提示与监管相关公示位（占位内容，待法务与运营填充）。"
    >
      <div className="space-y-6 rounded-xl border border-zinc-200 bg-white p-6 text-sm leading-relaxed text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-300">
        <section>
          <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">主体信息</h2>
          <p className="mt-2">
            平台运营主体、ICP 备案、联系方式等可在此区块公示。
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">风险提示</h2>
          <p className="mt-2">
            仓单交易涉及价格波动、交割与信用风险；请仔细阅读交易规则与合同条款。
          </p>
        </section>
      </div>
    </PageFrame>
  );
}

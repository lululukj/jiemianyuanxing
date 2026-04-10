import { PageFrame } from "@/components/page-frame";

const faq = [
  {
    q: "仓单从登记到交割要多久？",
    a: "取决于仓库入库、质检估价与上架审核；可在「我的仓单」查看状态机节点。",
  },
  {
    q: "竞拍保证金如何冻结与释放？",
    a: "参与前缴纳保证金；未中标释放，中标抵扣成交款（具体以规则与支付方案为准）。",
  },
  {
    q: "大宗如何签署合同？",
    a: "大宗详情页提供合同条款入口与询价单；成交后进入订单与交割协同。",
  },
];

export default function HelpPage() {
  return (
    <PageFrame
      title="流程与帮助中心"
      description="四步流程图文与常见问题；后续可接文档站点或富文本后台。"
      wide
    >
      <div className="grid gap-10 lg:grid-cols-2">
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
            四步流程
          </h2>
          <ol className="mt-4 space-y-4">
            {["登记", "质检估价", "上架", "成交交割"].map((step, i) => (
              <li
                key={step}
                className="flex gap-3 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/40"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">
                  {i + 1}
                </span>
                <div>
                  <p className="font-medium text-zinc-900 dark:text-zinc-100">{step}</p>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    {i === 0 && "创建入库/登记申请，草稿与仓库协同。"}
                    {i === 1 && "质检任务、录入与估价结果（人工 + 模型）。"}
                    {i === 2 && "配置起拍价、保证金、模式与时间窗口。"}
                    {i === 3 && "订单、货款、费用、出库与物流跟踪。"}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
            常见问题
          </h2>
          <ul className="mt-4 space-y-4">
            {faq.map((item) => (
              <li
                key={item.q}
                className="rounded-lg border border-zinc-200 bg-zinc-50/50 p-4 dark:border-zinc-800 dark:bg-zinc-950/40"
              >
                <p className="font-medium text-zinc-900 dark:text-zinc-100">{item.q}</p>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{item.a}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageFrame>
  );
}

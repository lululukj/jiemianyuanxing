import type { ReactNode } from "react";

type TradingMode = "auction" | "flash" | "fixed" | "bulk";

type ProductDetailShellProps = {
  title: string;
  sku: string;
  mode: TradingMode;
  meta: ReactNode;
  actionPanel: ReactNode;
  records?: ReactNode;
};

const modeLabel: Record<TradingMode, string> = {
  auction: "在线竞拍",
  flash: "限时抢购",
  fixed: "一口价",
  bulk: "大宗",
};

export function ProductDetailShell({
  title,
  sku,
  mode,
  meta,
  actionPanel,
  records,
}: ProductDetailShellProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/40">
          <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
            {modeLabel[mode]} · 标的详情壳
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            {title}
          </h1>
          <p className="mt-1 text-sm text-zinc-500">SKU / 仓单号：{sku}</p>
          <div className="mt-6 space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
            {meta}
          </div>
        </div>
        {records ? (
          <div className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50/50 p-6 dark:border-zinc-800 dark:bg-zinc-950/40">
            {records}
          </div>
        ) : null}
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/40">
        <h2 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">操作区</h2>
        <div className="mt-4">{actionPanel}</div>
      </div>
    </div>
  );
}

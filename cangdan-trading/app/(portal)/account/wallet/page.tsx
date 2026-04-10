import { PageFrame } from "@/components/page-frame";
import { accountSummaryDemo, walletTransactions } from "@/lib/demo-data";

export default function WalletPage() {
  return (
    <PageFrame title="钱包 / 流水" description="余额、冻结与资金流水（演示数据）。" wide>
      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/40">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          可用余额：¥{accountSummaryDemo.balance} · 冻结：¥{accountSummaryDemo.frozen}
        </p>
        <div className="mt-6 overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 text-xs text-zinc-500 dark:bg-zinc-900/80">
              <tr>
                <th className="px-3 py-2">时间</th>
                <th className="px-3 py-2">类型</th>
                <th className="px-3 py-2">金额</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {walletTransactions.map((row, i) => (
                <tr key={i}>
                  <td className="px-3 py-2 font-mono text-xs text-zinc-600">{row.time}</td>
                  <td className="px-3 py-2">{row.type}</td>
                  <td className="px-3 py-2 font-medium">{row.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PageFrame>
  );
}

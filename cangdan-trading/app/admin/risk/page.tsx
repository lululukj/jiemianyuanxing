import Link from "next/link";
import { PageFrame } from "@/components/page-frame";
import { adminRiskAlerts } from "@/lib/demo-data";

export default function AdminRiskPage() {
  return (
    <PageFrame
      title="风控与合规"
      description="黑白名单、限额、操作审计、大额出价二次确认（演示数据）。"
      wide
    >
      <ul className="space-y-3">
        {adminRiskAlerts.map((a) => (
          <li
            key={a.id}
            className="flex flex-wrap items-start justify-between gap-2 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/40"
          >
            <div>
              <span className="font-mono text-xs text-zinc-500">{a.id}</span>
              <p className="mt-1 text-sm text-zinc-800 dark:text-zinc-200">{a.summary}</p>
            </div>
            <span
              className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
                a.level === "高"
                  ? "bg-red-100 text-red-800 dark:bg-red-950/50 dark:text-red-200"
                  : "bg-amber-100 text-amber-900 dark:bg-amber-950/40 dark:text-amber-100"
              }`}
            >
              {a.level}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-zinc-500">
        完整审计见{" "}
        <Link href="/receipt-console/logs" className="font-medium text-zinc-900 underline dark:text-zinc-100">
          仓单后台 · 操作日志
        </Link>
        （演示）。
      </p>
    </PageFrame>
  );
}

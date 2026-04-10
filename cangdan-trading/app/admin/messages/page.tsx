import { PageFrame } from "@/components/page-frame";
import { adminMessageTemplates } from "@/lib/demo-data";

export default function AdminMessagesPage() {
  return (
    <PageFrame
      title="消息模板"
      description="站内信模板与短信/邮件/企微等渠道配置（演示数据）。"
      wide
    >
      <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-50 text-xs text-zinc-500 dark:bg-zinc-900/80">
            <tr>
              <th className="px-4 py-3">模板 ID</th>
              <th className="px-4 py-3">名称</th>
              <th className="px-4 py-3">渠道</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 bg-white dark:divide-zinc-800 dark:bg-zinc-950/40">
            {adminMessageTemplates.map((t) => (
              <tr key={t.id}>
                <td className="px-4 py-3 font-mono text-xs">{t.id}</td>
                <td className="px-4 py-3">{t.name}</td>
                <td className="px-4 py-3">{t.channel}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-zinc-500">
        模板变量示例：<code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">{"{标的}"}</code>、
        <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">{"{成交价}"}</code>、
        <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">{"{倒计时}"}</code>。
      </p>
    </PageFrame>
  );
}

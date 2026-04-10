import { PageFrame } from "@/components/page-frame";
import { messagesDemo } from "@/lib/demo-data";

export default function MessagesPage() {
  return (
    <PageFrame
      title="消息中心"
      description="出价、倒计时、成交通知等站内信；以下为演示数据。"
      wide
    >
      <ul className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-950/40">
        {messagesDemo.map((m) => (
          <li key={m.id} className="px-4 py-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <span className="font-medium text-zinc-900 dark:text-zinc-100">{m.title}</span>
              <span className="text-xs text-zinc-500">{m.time}</span>
            </div>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{m.preview}</p>
          </li>
        ))}
      </ul>
    </PageFrame>
  );
}

import { PageFrame } from "@/components/page-frame";
import { logisticsNodesDemo } from "@/lib/demo-data";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function LogisticsTrackingPage({ params }: PageProps) {
  const { id } = await params;

  return (
    <PageFrame
      title={`物流跟踪 · ${id}`}
      description="买家/货主可见的节点时间轴（演示数据）。"
      wide
    >
      <ol className="relative border-l border-zinc-200 pl-6 dark:border-zinc-700">
        {logisticsNodesDemo.map((node) => (
          <li key={node.step} className="mb-6">
            <span
              className={`absolute -left-[9px] mt-1.5 h-4 w-4 rounded-full border bg-white dark:bg-zinc-950 ${
                node.done
                  ? "border-[#F5A623] bg-[#F5A623]"
                  : "border-zinc-300 dark:border-zinc-600"
              }`}
            />
            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{node.step}</p>
            <p className="text-xs text-zinc-500">{node.time}</p>
          </li>
        ))}
      </ol>
    </PageFrame>
  );
}

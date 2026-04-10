import { PageFrame } from "@/components/page-frame";
import { adminMasterDataCategories } from "@/lib/demo-data";

export default function AdminMasterDataPage() {
  return (
    <PageFrame
      title="主数据与费率"
      description="仓库、库区、品类、质检项模板、估价参数、佣金/费率模板、合同模板等（演示数据）。"
      wide
    >
      <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-50 text-xs text-zinc-500 dark:bg-zinc-900/80">
            <tr>
              <th className="px-4 py-3">品类编码</th>
              <th className="px-4 py-3">名称</th>
              <th className="px-4 py-3">关联质检项</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 bg-white dark:divide-zinc-800 dark:bg-zinc-950/40">
            {adminMasterDataCategories.map((c) => (
              <tr key={c.code}>
                <td className="px-4 py-3 font-mono text-xs">{c.code}</td>
                <td className="px-4 py-3">{c.name}</td>
                <td className="px-4 py-3">{c.items} 项</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="mt-6 list-inside list-disc space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
        <li>仓库 / 库区、估价模型、佣金模板等可在对接后扩展为子页签。</li>
      </ul>
    </PageFrame>
  );
}

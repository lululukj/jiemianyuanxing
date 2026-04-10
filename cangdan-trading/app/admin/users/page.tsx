import { PageFrame } from "@/components/page-frame";
import { adminUsersRows } from "@/lib/demo-data";

export default function AdminUsersPage() {
  return (
    <PageFrame
      title="用户与认证审核"
      description="货主、买家、运营、仓储等角色；企业实名与资质审核（演示数据）。"
      wide
    >
      <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-50 text-xs uppercase text-zinc-500 dark:bg-zinc-900/80">
            <tr>
              <th className="px-4 py-3">主体</th>
              <th className="px-4 py-3">角色</th>
              <th className="px-4 py-3">状态</th>
              <th className="px-4 py-3">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 bg-white dark:divide-zinc-800 dark:bg-zinc-950/40">
            {adminUsersRows.map((row, i) => (
              <tr key={i}>
                <td className="px-4 py-3">{row.name}</td>
                <td className="px-4 py-3">{row.role}</td>
                <td className="px-4 py-3">{row.status}</td>
                <td className="px-4 py-3 text-zinc-500">查看</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageFrame>
  );
}

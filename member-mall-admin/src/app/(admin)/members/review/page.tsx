import Link from "next/link";
import { PageHeader } from "@/components/admin/page-header";

const applications = [
  {
    id: "R-20260410-001",
    nickname: "华东鞋服商行",
    phone: "137****2210",
    type: "企业采购",
    submittedAt: "2026-04-10 14:22",
    status: "待审核",
  },
  {
    id: "R-20260409-002",
    nickname: "跑友小张",
    phone: "139****8801",
    type: "个人",
    submittedAt: "2026-04-09 09:15",
    status: "待审核",
  },
  {
    id: "R-20260408-003",
    nickname: "校园团购李",
    phone: "136****0099",
    type: "企业采购",
    submittedAt: "2026-04-08 16:40",
    status: "已通过",
  },
  {
    id: "R-20260407-004",
    nickname: "测试账号",
    phone: "135****0000",
    type: "个人",
    submittedAt: "2026-04-07 11:02",
    status: "已驳回",
  },
];

export default function MemberReviewPage() {
  return (
    <>
      <PageHeader
        title="会员资格审核"
        description="审核通过邀请链接或开放入口提交的会员入驻申请；支持通过、驳回与补充材料。"
        actions={
          <Link
            href="/members/invite"
            className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-600"
          >
            邀请会员
          </Link>
        }
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {["全部", "待审核", "已通过", "已驳回"].map((t, i) => (
          <button
            key={t}
            type="button"
            className={`rounded-full px-3 py-1 text-sm ${
              i === 0
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-zinc-50 text-xs text-zinc-500 dark:bg-zinc-800/80">
            <tr>
              <th className="px-4 py-2 font-medium">申请单号</th>
              <th className="px-4 py-2 font-medium">昵称</th>
              <th className="px-4 py-2 font-medium">手机</th>
              <th className="px-4 py-2 font-medium">类型</th>
              <th className="px-4 py-2 font-medium">提交时间</th>
              <th className="px-4 py-2 font-medium">状态</th>
              <th className="px-4 py-2 font-medium">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {applications.map((row) => (
              <tr key={row.id} className="text-zinc-800 dark:text-zinc-200">
                <td className="px-4 py-3 font-mono text-xs">{row.id}</td>
                <td className="px-4 py-3">{row.nickname}</td>
                <td className="px-4 py-3 text-xs">{row.phone}</td>
                <td className="px-4 py-3">{row.type}</td>
                <td className="px-4 py-3 text-xs text-zinc-500">{row.submittedAt}</td>
                <td className="px-4 py-3">
                  <span
                    className={
                      row.status === "待审核"
                        ? "rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-900 dark:bg-amber-950 dark:text-amber-100"
                        : row.status === "已通过"
                          ? "rounded-full bg-emerald-100 px-2 py-0.5 text-xs text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
                          : "rounded-full bg-zinc-200 px-2 py-0.5 text-xs dark:bg-zinc-700"
                    }
                  >
                    {row.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <Link
                    href={`/members/review/${encodeURIComponent(row.id)}`}
                    className="font-medium text-blue-600 hover:underline dark:text-blue-400"
                  >
                    审核
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

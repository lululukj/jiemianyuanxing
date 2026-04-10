import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/admin/page-header";

const mock: Record<
  string,
  {
    nickname: string;
    phone: string;
    type: string;
    company?: string;
    creditCode?: string;
    contact: string;
    category: string;
    submittedAt: string;
    status: string;
  }
> = {
  "R-20260410-001": {
    nickname: "华东鞋服商行",
    phone: "137****2210",
    type: "企业采购",
    company: "上海某某贸易有限公司",
    creditCode: "91310000MA1FL0XXXX",
    contact: "王某某",
    category: "运动鞋批发、团购",
    submittedAt: "2026-04-10 14:22",
    status: "待审核",
  },
  "R-20260409-002": {
    nickname: "跑友小张",
    phone: "139****8801",
    type: "个人",
    contact: "张某",
    category: "跑步鞋、服饰",
    submittedAt: "2026-04-09 09:15",
    status: "待审核",
  },
  "R-20260408-003": {
    nickname: "校园团购李",
    phone: "136****0099",
    type: "企业采购",
    company: "某某教育科技有限公司",
    creditCode: "91440100MA5XXXXXX",
    contact: "李某",
    category: "校服、童鞋",
    submittedAt: "2026-04-08 16:40",
    status: "已通过",
  },
  "R-20260407-004": {
    nickname: "测试账号",
    phone: "135****0000",
    type: "个人",
    contact: "测试",
    category: "—",
    submittedAt: "2026-04-07 11:02",
    status: "已驳回",
  },
};

export default async function MemberReviewDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const decoded = decodeURIComponent(id);
  const row = mock[decoded];

  if (!row) {
    notFound();
  }

  const pending = row.status === "待审核";

  return (
    <>
      <div className="mb-4">
        <Link
          href="/members/review"
          className="text-sm text-blue-600 hover:underline dark:text-blue-400"
        >
          ← 返回审核列表
        </Link>
      </div>
      <PageHeader
        title={`审核 · ${decoded}`}
        description="核对入驻信息与资质；通过后将生成会员账号并通知申请人。"
        actions={
          pending ? (
            <span className="rounded-full bg-amber-100 px-2 py-1 text-xs text-amber-900 dark:bg-amber-950 dark:text-amber-100">
              待审核
            </span>
          ) : (
            <span className="rounded-full bg-zinc-200 px-2 py-1 text-xs dark:bg-zinc-700">
              {row.status}
            </span>
          )
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold">会员基础信息</h2>
            <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-zinc-500">会员昵称</dt>
                <dd>{row.nickname}</dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500">手机号</dt>
                <dd>{row.phone}</dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500">会员类型</dt>
                <dd>{row.type}</dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500">提交时间</dt>
                <dd>{row.submittedAt}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold">主体与资质</h2>
            <dl className="mt-3 space-y-2 text-sm">
              {row.company ? (
                <div>
                  <dt className="text-xs text-zinc-500">企业全称</dt>
                  <dd>{row.company}</dd>
                </div>
              ) : null}
              {row.creditCode ? (
                <div>
                  <dt className="text-xs text-zinc-500">统一社会信用代码</dt>
                  <dd className="font-mono text-xs">{row.creditCode}</dd>
                </div>
              ) : null}
              <div>
                <dt className="text-xs text-zinc-500">法定代表人 / 联系人</dt>
                <dd>{row.contact}</dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500">品类兴趣</dt>
                <dd>{row.category}</dd>
              </div>
            </dl>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold">审核操作</h2>
            {pending ? (
              <>
                <label className="mt-3 block text-xs text-zinc-500">审核意见</label>
                <textarea
                  rows={4}
                  placeholder="通过可留空；驳回请说明原因"
                  className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
                />
                <div className="mt-3 flex flex-col gap-2">
                  <button
                    type="button"
                    className="w-full rounded-lg bg-emerald-600 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                  >
                    通过
                  </button>
                  <button
                    type="button"
                    className="w-full rounded-lg border border-red-300 py-2 text-sm font-medium text-red-700 dark:border-red-900 dark:text-red-300"
                  >
                    驳回
                  </button>
                  <button
                    type="button"
                    className="w-full rounded-lg border border-zinc-300 py-2 text-sm dark:border-zinc-600"
                  >
                    要求补充材料
                  </button>
                </div>
              </>
            ) : (
              <p className="mt-2 text-sm text-zinc-500">
                该申请已{row.status}，仅可查看。
              </p>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/admin/page-header";

const mockDetail: Record<
  string,
  {
    member: string;
    lines: { name: string; qty: number; price: number }[];
    shipping: number;
    pointsUsed: number;
    pointsToReturn: number;
    type: string;
  }
> = {
  "ORD-20260410-001": {
    member: "138****8000（Lv5）",
    lines: [{ name: "会员定制礼盒", qty: 1, price: 239.2 }],
    shipping: 0,
    pointsUsed: 2000,
    pointsToReturn: 2000,
    type: "普通",
  },
  "ORD-20260410-002": {
    member: "139****1203（Lv3）",
    lines: [{ name: "积分兑换 · 品牌帆布袋", qty: 1, price: 0 }],
    shipping: 0,
    pointsUsed: 3500,
    pointsToReturn: 3500,
    type: "积分赠品",
  },
  "ORD-20260409-088": {
    member: "136****9921（Lv1）",
    lines: [{ name: "有机燕麦片 1kg", qty: 1, price: 89 }],
    shipping: 10,
    pointsUsed: 0,
    pointsToReturn: 0,
    type: "普通",
  },
  "ORD-20260408-112": {
    member: "137****5510（Lv3）",
    lines: [{ name: "护手霜套装", qty: 1, price: 158 }],
    shipping: 0,
    pointsUsed: 500,
    pointsToReturn: 500,
    type: "普通",
  },
  "ORD-20260407-088": {
    member: "135****0092（Lv1）",
    lines: [{ name: "运费补差链接", qty: 1, price: 39 }],
    shipping: 0,
    pointsUsed: 0,
    pointsToReturn: 0,
    type: "普通",
  },
};

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const decoded = decodeURIComponent(id);
  const detail = mockDetail[decoded];

  if (!detail) {
    notFound();
  }

  const subtotal = detail.lines.reduce((s, l) => s + l.price * l.qty, 0);

  return (
    <>
      <div className="mb-4">
        <Link
          href="/orders"
          className="text-sm text-blue-600 hover:underline dark:text-blue-400"
        >
          ← 返回订单列表
        </Link>
      </div>
      <PageHeader
        title={`订单详情 · ${decoded}`}
        description="运营可在合规场景下调整运费或商品金额；退款时自动计算应退回积分，并支持手工补分。"
        actions={
          <span className="rounded-full bg-zinc-100 px-2 py-1 text-xs dark:bg-zinc-800">
            {detail.type}
          </span>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold">商品明细</h2>
            <ul className="mt-3 divide-y divide-zinc-100 dark:divide-zinc-800">
              {detail.lines.map((l) => (
                <li
                  key={l.name}
                  className="flex justify-between py-2 text-sm"
                >
                  <span>
                    {l.name} × {l.qty}
                  </span>
                  <span className="tabular-nums">¥{l.price}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-3 space-y-1 border-t border-zinc-100 pt-3 text-sm dark:border-zinc-800">
              <div className="flex justify-between">
                <dt className="text-zinc-500">商品小计</dt>
                <dd className="tabular-nums">¥{subtotal}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-zinc-500">运费</dt>
                <dd className="tabular-nums">¥{detail.shipping}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-zinc-500">使用积分（抵现）</dt>
                <dd className="tabular-nums">{detail.pointsUsed}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold">发货</h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {detail.type === "积分赠品"
                ? "积分赠品单：可走简化履约 / 指定仓库批次，与普通商品分流。"
                : "普通商品：标准电商发货流程与承运商对接。"}
            </p>
            <button
              type="button"
              className="mt-3 rounded-lg bg-zinc-900 px-3 py-2 text-sm text-white dark:bg-zinc-100 dark:text-zinc-900"
            >
              录入物流单号
            </button>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold">会员</h2>
            <p className="mt-2 text-sm">{detail.member}</p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold">运营改价（示意）</h2>
            <label className="mt-3 block text-xs text-zinc-500">商品金额调整</label>
            <input
              type="text"
              defaultValue={String(subtotal)}
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
            />
            <label className="mt-3 block text-xs text-zinc-500">运费调整</label>
            <input
              type="text"
              defaultValue={String(detail.shipping)}
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
            />
            <label className="mt-3 block text-xs text-zinc-500">改价原因</label>
            <textarea
              rows={2}
              placeholder="如：批量采购协议价、客诉补偿"
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
            />
            <button
              type="button"
              className="mt-3 w-full rounded-lg border border-zinc-300 py-2 text-sm font-medium dark:border-zinc-600"
            >
              提交审批
            </button>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold">退款与积分</h2>
            <p className="mt-2 text-xs text-zinc-500">
              退款成功后，系统将自动回退消费所获积分，并返还已抵扣积分（示意值）。
            </p>
            <p className="mt-2 text-sm">
              预计退回积分：
              <span className="ml-1 font-semibold tabular-nums">
                {detail.pointsToReturn}
              </span>
            </p>
            <button
              type="button"
              className="mt-3 w-full rounded-lg bg-amber-100 py-2 text-sm font-medium text-amber-900 dark:bg-amber-950 dark:text-amber-100"
            >
              手工补分（需原因）
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}

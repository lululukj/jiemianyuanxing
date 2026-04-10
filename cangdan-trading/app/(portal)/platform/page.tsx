import Link from "next/link";
import { PageFrame } from "@/components/page-frame";
import { IconDocument, IconGavel } from "@/components/home/icons";

export default function PlatformOverviewPage() {
  return (
    <PageFrame
      title="平台概览"
      description="群兴集团面向总部与供应商的一体化平台，由「仓单管理系统」与「拍卖系统」双核构成，数据与流程贯通。"
      wide
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0F172A] text-[#F5A623]">
              <IconDocument className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">仓单管理系统</h2>
              <p className="text-xs text-slate-500">入仓、权属、质检、估价、仓库协同</p>
            </div>
          </div>
          <ul className="mt-5 space-y-2 text-sm text-slate-600">
            <li>· 供应商提交货物入仓，生成标准化仓单（WH 编号可追溯）</li>
            <li>· 质检估价：人工定级 + AI 辅助市场估价</li>
            <li>· 与仓储协同：入库、库存、出库与货权转移记录</li>
            <li>· 上架前策略：起拍价、保证金、竞价窗口配置</li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/seller"
              className="rounded-lg bg-[#0F172A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1e293b]"
            >
              供应商工作台
            </Link>
            <Link
              href="/seller/receipts/new"
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-[#0F172A] hover:bg-slate-50"
            >
              新建仓单登记
            </Link>
            <Link
              href="/warehouse"
              className="text-sm font-medium text-[#F5A623] hover:underline"
            >
              仓储协同
            </Link>
            <Link
              href="/receipt-console"
              className="rounded-lg border border-[#F5A623] bg-amber-50/50 px-4 py-2 text-sm font-semibold text-[#b45309] hover:bg-amber-100"
            >
              总部仓单后台
            </Link>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1A1D2E] text-[#F5A623]">
              <IconGavel className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">拍卖系统</h2>
              <p className="text-xs text-slate-500">大厅、专场、竞价、保证金、订单</p>
            </div>
          </div>
          <ul className="mt-5 space-y-2 text-sm text-slate-600">
            <li>· 多模式交易：在线竞拍、限时抢购、一口价、大宗</li>
            <li>· 拍卖大厅与专场：倒计时、当前价、参拍人数与库存展示</li>
            <li>· 保证金与出价风控；恶意出价监控与流拍处理（运营侧）</li>
            <li>· 成交后订单、资金清算与交割协同（对接仓单与仓储）</li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/auction"
              className="rounded-lg bg-[#F5A623] px-4 py-2 text-sm font-semibold text-[#1A1D2E] hover:bg-[#e09420]"
            >
              拍卖大厅
            </Link>
            <Link
              href="/modes"
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-[#0F172A] hover:bg-slate-50"
            >
              交易模式说明
            </Link>
            <Link
              href="/account/deposit"
              className="text-sm font-medium text-[#F5A623] hover:underline"
            >
              保证金
            </Link>
          </div>
        </section>
      </div>

      <p className="mt-10 text-center text-sm text-slate-500">
        仓单业务审核与日志见{" "}
        <Link href="/receipt-console" className="font-medium text-[#F5A623] hover:underline">
          仓单后台管理
        </Link>
        ；拍卖运营配置见{" "}
        <Link href="/admin/auctions" className="font-medium text-[#F5A623] hover:underline">
          运营后台 · 拍卖与活动
        </Link>
        ；主数据与费率见{" "}
        <Link href="/admin/master-data" className="font-medium text-[#F5A623] hover:underline">
          主数据与费率
        </Link>
        。
      </p>
    </PageFrame>
  );
}

import Link from "next/link";
import { IconDocument, IconGavel, IconMonitorConsole } from "@/components/home/icons";

export function SystemEntryCards() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      <Link
        href="/seller"
        className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-[#F5A623]/50 hover:shadow-md"
      >
        <div className="flex items-start gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-[#F5A623]">
            <IconDocument className="h-7 w-7" />
          </span>
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wide text-[#F5A623]">
              子系统一
            </span>
            <h3 className="mt-1 text-xl font-bold text-[#0F172A]">仓单管理系统</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              供应商入仓登记、标准化仓单、质检估价、货权与仓库协同；与 WMS/主数据对接。
            </p>
            <span className="mt-4 inline-block text-sm font-semibold text-[#F5A623] group-hover:underline">
              进入供应商工作台 →
            </span>
          </div>
        </div>
      </Link>
      <Link
        href="/auction"
        className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-[#F5A623]/50 hover:shadow-md"
      >
        <div className="flex items-start gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#1A1D2E] text-[#F5A623]">
            <IconGavel className="h-7 w-7" />
          </span>
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wide text-[#F5A623]">
              子系统二
            </span>
            <h3 className="mt-1 text-xl font-bold text-[#0F172A]">拍卖系统</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              拍卖大厅、专场与倒计时、保证金与出价、成交与订单；运营可配置场次与展示位。
            </p>
            <span className="mt-4 inline-block text-sm font-semibold text-[#F5A623] group-hover:underline">
              进入拍卖大厅 →
            </span>
          </div>
        </div>
      </Link>
      <Link
        href="/receipt-console"
        className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-[#F5A623]/50 hover:shadow-md md:col-span-2 lg:col-span-1"
      >
        <div className="flex items-start gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-slate-800 text-[#F5A623]">
            <IconMonitorConsole className="h-7 w-7" />
          </span>
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wide text-[#F5A623]">
              总部后台
            </span>
            <h3 className="mt-1 text-xl font-bold text-[#0F172A]">仓单后台管理</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              审核登记、质检估价、上架策略与全链路监控；操作日志集中审计与追溯。
            </p>
            <span className="mt-4 inline-block text-sm font-semibold text-[#F5A623] group-hover:underline">
              进入仓单后台 →
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

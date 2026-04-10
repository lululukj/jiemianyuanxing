import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white py-10 text-sm text-slate-600">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[#F5A623]">群兴集团</p>
          <p className="mt-1 font-semibold text-[#0F172A]">仓单管理与拍卖系统</p>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-500">
            仓单管理系统（登记、质检、仓储协同）与拍卖系统（竞价、保证金、订单）一体化，服务总部与供应商。
          </p>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-2">
          <Link href="/platform" className="hover:text-[#F5A623]">
            平台概览
          </Link>
          <Link href="/receipt-console" className="hover:text-[#F5A623]">
            仓单后台
          </Link>
          <Link href="/about" className="hover:text-[#F5A623]">
            关于与合规
          </Link>
          <Link href="/help" className="hover:text-[#F5A623]">
            帮助中心
          </Link>
          <Link href="/messages" className="hover:text-[#F5A623]">
            消息中心
          </Link>
          <Link href="/verify" className="hover:text-[#F5A623]">
            企业认证
          </Link>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl border-t border-slate-100 px-4 pt-6 text-xs text-slate-400 sm:px-6">
        © 2026 群兴集团 · 仓单管理与拍卖系统 · 演示界面
      </p>
    </footer>
  );
}

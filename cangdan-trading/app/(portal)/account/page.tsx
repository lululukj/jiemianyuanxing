import Link from "next/link";
import { PageFrame } from "@/components/page-frame";

const links = [
  { href: "/account/wallet", label: "账户余额与流水" },
  { href: "/account/deposit", label: "保证金" },
  { href: "/account/recharge", label: "充值" },
  { href: "/account/settlement", label: "成交结算单" },
];

export default function AccountHubPage() {
  return (
    <PageFrame
      title="账户中心"
      description="余额、冻结（保证金）、流水；充值/提现/绑卡视支付方案接入。"
      wide
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="rounded-xl border border-zinc-200 bg-white p-5 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950/40 dark:hover:border-zinc-700"
          >
            <span className="font-medium text-zinc-900 dark:text-zinc-100">{l.label}</span>
            <p className="mt-2 text-sm text-zinc-500">进入</p>
          </Link>
        ))}
      </div>
    </PageFrame>
  );
}

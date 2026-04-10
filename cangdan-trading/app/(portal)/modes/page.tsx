import { PageFrame } from "@/components/page-frame";
import {
  IconBulk,
  IconClock,
  IconGavel,
  IconTag,
} from "@/components/home/icons";
import { TradingModeCard } from "@/components/home/trading-mode-card";

const modes = [
  {
    href: "/auction",
    title: "在线竞拍",
    description: "实时竞价、公开透明，价高者得；含保证金与出价记录。",
    icon: <IconGavel className="h-full w-full" />,
  },
  {
    href: "/flash",
    title: "限时抢购",
    description: "限时专场、库存倒计时，先到先得，适合快周转标品。",
    icon: <IconClock className="h-full w-full" />,
  },
  {
    href: "/fixed-price",
    title: "一口价",
    description: "明码标价、即时下单，无需等待竞价结束。",
    icon: <IconTag className="h-full w-full" />,
  },
  {
    href: "/bulk",
    title: "大宗交易",
    description: "大批量采购与量价协商，合同条款与批量交割协同。",
    icon: <IconBulk className="h-full w-full" />,
  },
];

export default function ModesPage() {
  return (
    <PageFrame
      title="交易模式说明"
      description="四种模式共用统一标的详情壳，操作区按模式切换出价、抢购、一口价或大宗询价。"
      wide
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {modes.map((m) => (
          <TradingModeCard
            key={m.href}
            href={m.href}
            title={m.title}
            description={m.description}
            icon={m.icon}
          />
        ))}
      </div>
    </PageFrame>
  );
}

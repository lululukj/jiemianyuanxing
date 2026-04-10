"use client";

import { createPortal } from "react-dom";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";

/** 避免 SSR 与浏览器对浮点序列化不一致导致 SVG 属性 hydration 报错 */
function roundSvg(n: number, places = 4) {
  const p = 10 ** places;
  return Math.round(n * p) / p;
}

function formatNow(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  const h = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  const s = String(d.getSeconds()).padStart(2, "0");
  return `${y}年${m}月${day}日 ${h}:${min}:${s} UTC`;
}

function Sparkline({
  points,
  gradientId,
}: {
  points: number[];
  /** 文档内唯一；勿用 useId()，避免 `:` 在 svg url(#…) 中引发解析差异 */
  gradientId: string;
}) {
  const w = 104;
  const h = 26;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const pad = 2;
  const coords = points.map((p, i) => {
    const x = roundSvg(pad + (i / (points.length - 1)) * (w - pad * 2), 3);
    const y = roundSvg(
      h -
        pad -
        ((p - min) / (max - min || 1)) * (h - pad * 2),
      3,
    );
    return `${x},${y}`;
  });
  return (
    <svg
      width={w}
      height={h}
      className="opacity-90"
      aria-hidden
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#00f5ff" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#00f5ff" />
        </linearGradient>
      </defs>
      <polyline
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="1.5"
        points={coords.join(" ")}
      />
    </svg>
  );
}

function BarChart({
  items,
  /** 跨境综合卡：加高柱条绘制区，视觉更饱满 */
  tall = false,
  /** 柱顶展示数值（与 tall 搭配） */
  showValues = false,
}: {
  items: { label: string; value: number; color?: string }[];
  tall?: boolean;
  showValues?: boolean;
}) {
  const max = Math.max(...items.map((i) => i.value));
  return (
    <div
      className={`flex h-full w-full flex-col justify-end gap-1.5 ${
        tall
          ? "min-h-[min(42vh,360px)] sm:min-h-[min(46vh,420px)] md:min-h-[min(48vh,480px)] lg:min-h-[min(50vh,560px)]"
          : "min-h-[72px]"
      }`}
    >
      <div
        className={`flex flex-1 items-end gap-1 sm:gap-1.5 md:gap-2 ${
          tall
            ? "min-h-[18rem] sm:min-h-[22rem] md:min-h-[26rem] lg:min-h-[min(38vh,30rem)]"
            : "min-h-0"
        }`}
      >
        {items.map((it) => (
          <div
            key={it.label}
            className="flex min-h-0 flex-1 flex-col items-center justify-end gap-0.5"
          >
            {showValues && (
              <span className="font-mono text-[10px] leading-none text-[#00f5ff] sm:text-[11px]">
                {it.value}
              </span>
            )}
            <div
              className={`w-full rounded-t-md transition-all ${
                tall
                  ? "max-w-[52px] sm:max-w-[56px] md:max-w-[60px]"
                  : "max-w-[48px] sm:max-w-[52px]"
              }`}
              style={{
                height: `${roundSvg((it.value / max) * 100, 2)}%`,
                minHeight: tall ? 12 : 8,
                background: it.color ?? "linear-gradient(180deg, #00f5ff, #0066aa)",
                boxShadow: "0 0 12px rgba(0,245,255,0.35)",
              }}
            />
            <span className="max-w-full truncate text-[10px] text-[var(--ds-muted)]">
              {it.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Donut({
  segments,
  large = false,
}: {
  segments: { label: string; pct: number }[];
  large?: boolean;
}) {
  const r = large ? 34 : 30;
  const sw = large ? 13 : 12;
  const c = 2 * Math.PI * r;
  let cumLen = 0;
  const svgPx = large ? 102 : 88;
  return (
    <div
      className={`flex min-h-0 flex-shrink-0 items-center gap-2 ${large ? "md:gap-3" : ""}`}
    >
      <svg
        width={svgPx}
        height={svgPx}
        viewBox="0 0 100 100"
        className={large ? "shrink-0" : ""}
        aria-hidden
      >
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="rgba(0,245,255,0.12)"
          strokeWidth={sw}
        />
        {segments.map((seg, i) => {
          const segLen = roundSvg((seg.pct / 100) * c);
          const offset = roundSvg(-cumLen);
          cumLen += segLen;
          const hue = 170 + i * 28;
          const gap = roundSvg(c - segLen);
          return (
            <circle
              key={seg.label}
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke={`hsl(${hue} 90% 55%)`}
              strokeWidth={sw}
              strokeDasharray={`${segLen} ${gap}`}
              strokeDashoffset={offset}
              transform="rotate(-90 50 50)"
              style={{ filter: "drop-shadow(0 0 6px rgba(0,245,255,0.4))" }}
            />
          );
        })}
      </svg>
      <ul
        className={`flex min-w-0 flex-col gap-0.5 ${large ? "gap-1 text-[11px] sm:text-[12px]" : "text-[10px]"}`}
      >
        {segments.map((s) => (
          <li key={s.label} className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00f5ff]" />
            <span className="text-[var(--ds-muted)]">{s.label}</span>
            <span className="font-mono text-[#00f5ff]">{s.pct}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Gauge({
  value,
  label,
  compact,
}: {
  value: number;
  label: string;
  /** 窄栏时缩小半圆与字号 */
  compact?: boolean;
}) {
  const r = compact ? 22 : 28;
  const cx = 40;
  const cy = 40;
  const arcLen = roundSvg(Math.PI * r);
  const filled = roundSvg((value / 100) * arcLen);
  return (
    <div className="flex flex-col items-center">
      <svg
        width={compact ? 64 : 80}
        height={compact ? 40 : 48}
        viewBox="0 0 80 48"
        aria-hidden
      >
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 0 ${cx + r} ${cy}`}
          fill="none"
          stroke="rgba(0,245,255,0.15)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 0 ${cx + r} ${cy}`}
          fill="none"
          stroke="#00f5ff"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${filled} ${arcLen}`}
          style={{ filter: "drop-shadow(0 0 6px rgba(0,245,255,0.5))" }}
        />
      </svg>
      <span
        className={`-mt-1 font-mono text-[#00f5ff] ${compact ? "text-base" : "text-lg"}`}
      >
        {value}%
      </span>
      <span
        className={`text-[var(--ds-muted)] ${compact ? "max-w-[5.5rem] text-center text-[9px] leading-tight" : "text-[10px]"}`}
      >
        {label}
      </span>
    </div>
  );
}

function ProgressRow({
  label,
  value,
  pct,
}: {
  label: string;
  value: string;
  pct: number;
}) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-[11px]">
        <span className="text-[var(--ds-muted)]">{label}</span>
        <span className="font-mono text-[#00f5ff]">{value}</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[rgba(0,245,255,0.12)]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#0066aa] to-[#00f5ff]"
          style={{
            width: `${pct}%`,
            boxShadow: "0 0 8px rgba(0,245,255,0.5)",
          }}
        />
      </div>
    </div>
  );
}

/** 放大层内模拟图表演示（SVG id 需唯一，由 chartIdPrefix 保证） */
function MiniDemoCharts({ chartIdPrefix }: { chartIdPrefix: string }) {
  const gArea = `${chartIdPrefix}-area`;
  const gMini = `${chartIdPrefix}-mini`;
  const trend = [38, 44, 41, 50, 54, 52, 59, 64, 61, 68, 72, 70];
  const w = 340;
  const h = 92;
  const pad = 6;
  const max = Math.max(...trend);
  const min = Math.min(...trend);
  const coords = trend.map((p, i) => {
    const x = roundSvg(
      pad + (i / (trend.length - 1)) * (w - pad * 2),
      3,
    );
    const y = roundSvg(
      h -
        pad -
        ((p - min) / (max - min || 1)) * (h - pad * 2),
      3,
    );
    return { x, y };
  });
  const linePath = coords
    .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`)
    .join(" ");
  const areaPath = `${linePath} L ${coords[coords.length - 1]!.x} ${h - pad} L ${coords[0]!.x} ${h - pad} Z`;

  const barItems = [
    { label: "华东", v: 86 },
    { label: "华南", v: 72 },
    { label: "华北", v: 64 },
    { label: "西部", v: 58 },
  ];
  const barMax = Math.max(...barItems.map((b) => b.v));

  const microSparks = [
    { label: "峰值", pts: [22, 28, 26, 34, 38, 36, 42] },
    { label: "均值", pts: [30, 32, 31, 35, 36, 35, 38] },
    { label: "谷值", pts: [18, 20, 19, 22, 24, 23, 26] },
  ];

  return (
    <div className="mt-4 space-y-3 border-t border-[rgba(0,245,255,0.18)] pt-4">
      <p className="text-[10px] text-[var(--ds-muted)]">
        以下为模拟演示图表，用于展示放大态下的信息密度
      </p>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <div className="rounded-xl border border-[rgba(0,245,255,0.18)] bg-[rgba(0,15,35,0.45)] p-2">
          <div className="mb-1 flex items-center justify-between text-[10px] text-[var(--ds-muted)]">
            <span>近 24h 趋势（演示）</span>
            <span className="font-mono text-[#00f5ff]/90">环比 +4.2%</span>
          </div>
          <svg
            width="100%"
            height={h}
            viewBox={`0 0 ${w} ${h}`}
            className="block overflow-visible"
            aria-hidden
          >
            <defs>
              <linearGradient id={gArea} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00f5ff" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#00f5ff" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <path d={areaPath} fill={`url(#${gArea})`} />
            <path
              d={linePath}
              fill="none"
              stroke="#00f5ff"
              strokeWidth="1.5"
              style={{ filter: "drop-shadow(0 0 6px rgba(0,245,255,0.4))" }}
            />
          </svg>
        </div>
        <div className="rounded-xl border border-[rgba(0,245,255,0.18)] bg-[rgba(0,15,35,0.45)] p-2">
          <div className="mb-2 text-[10px] text-[var(--ds-muted)]">
            区域对比（演示 · %）
          </div>
          <div className="flex flex-col gap-2">
            {barItems.map((b) => (
              <div
                key={b.label}
                className="flex items-center gap-2 text-[10px]"
              >
                <span className="w-8 shrink-0 text-[var(--ds-muted)]">
                  {b.label}
                </span>
                <div className="h-2.5 min-w-0 flex-1 overflow-hidden rounded-full bg-[rgba(0,245,255,0.1)]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0066aa] to-[#00f5ff]"
                    style={{ width: `${roundSvg((b.v / barMax) * 100, 2)}%` }}
                  />
                </div>
                <span className="w-8 shrink-0 text-right font-mono text-[#00f5ff]">
                  {b.v}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {microSparks.map((m, mi) => {
          const mw = 120;
          const mh = 36;
          const mx = Math.max(...m.pts);
          const mn = Math.min(...m.pts);
          const mc = m.pts.map((p, i) => {
            const x = roundSvg((i / (m.pts.length - 1)) * (mw - 4), 2);
            const y = roundSvg(
              mh -
                2 -
                ((p - mn) / (mx - mn || 1)) * (mh - 4),
              2,
            );
            return `${x},${y}`;
          });
          return (
            <div
              key={m.label}
              className="rounded-lg border border-[rgba(0,245,255,0.15)] bg-[rgba(0,15,35,0.35)] p-2"
            >
              <div className="mb-1 text-[10px] text-[var(--ds-muted)]">
                {m.label}（7 点）
              </div>
              <svg
                width={mw}
                height={mh}
                viewBox={`0 0 ${mw} ${mh}`}
                aria-hidden
              >
                <defs>
                  <linearGradient
                    id={`${gMini}-${mi}`}
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="0"
                  >
                    <stop offset="0%" stopColor="#00f5ff" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#00f5ff" />
                  </linearGradient>
                </defs>
                <polyline
                  fill="none"
                  stroke={`url(#${gMini}-${mi})`}
                  strokeWidth="1.5"
                  points={mc.join(" ")}
                />
              </svg>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CardMoreBlock({
  hintTitle,
  extraLines,
  chartIdPrefix,
}: {
  hintTitle: string;
  extraLines: string[];
  chartIdPrefix: string;
}) {
  return (
    <div className="mt-3 border-t border-[rgba(0,245,255,0.22)] pt-3">
      <div className="mb-2 border-l-2 border-[#00f5ff] pl-2 text-sm font-semibold text-[#e8fbff] sm:text-base">
        {hintTitle}
      </div>
      <ul className="space-y-1.5 border-l-2 border-[rgba(0,245,255,0.35)] pl-2.5 text-[11px] leading-relaxed sm:text-[12px]">
        {extraLines.map((line) => (
          <li key={line} className="text-[var(--ds-muted)]">
            <span className="mr-1.5 inline-block h-1 w-1 rounded-full bg-[#00f5ff]/80 align-middle" />
            {line}
          </li>
        ))}
      </ul>
      <MiniDemoCharts chartIdPrefix={chartIdPrefix} />
    </div>
  );
}

/**
 * 点击放大：整张 ds-panel 通过 Portal 浮到视口正中，原位置占位；
 * 浮层内为同一样式卡片 + 「更多明细」；打开时底层全屏虚化。
 */
function HoverInsightPanel({
  children,
  extraLines,
  hintTitle = "更多关键明细",
  className = "",
  panelClassName = "ds-shape-default",
  overlayMounted,
}: {
  children: ReactNode;
  extraLines: string[];
  hintTitle?: string;
  className?: string;
  /** 卡片轮廓：非对称圆角、切角等，避免千篇一律矩形 */
  panelClassName?: string;
  overlayMounted: boolean;
}) {
  const [lifted, setLifted] = useState(false);
  const [placeholderH, setPlaceholderH] = useState<number | null>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const liftChartId = useId().replace(/:/g, "x");

  useEffect(() => {
    if (!lifted) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLifted(false);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [lifted]);

  const openLift = () => {
    if (!overlayMounted || lifted) return;
    const el = surfaceRef.current;
    if (el) setPlaceholderH(el.getBoundingClientRect().height);
    setLifted(true);
  };

  const closeLift = () => setLifted(false);

  const onSurfaceKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!overlayMounted || lifted) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLift();
    }
  };

  const liftedCard = (
    <div
      className={`ds-hover-panel ds-panel relative flex max-h-[min(92vh,980px)] w-full max-w-6xl flex-col overflow-y-auto p-4 shadow-[0_0_48px_rgba(0,200,255,0.22),0_24px_48px_rgba(0,40,70,0.45)] sm:p-5 ${panelClassName}`}
    >
      {children}
      <CardMoreBlock
        chartIdPrefix={liftChartId}
        extraLines={extraLines}
        hintTitle={hintTitle}
      />
    </div>
  );

  const portal =
    overlayMounted &&
    lifted &&
    typeof document !== "undefined"
      ? createPortal(
          <div
            className="fixed inset-0 z-[220] flex items-center justify-center p-3 sm:p-5"
            role="dialog"
            aria-modal="true"
            aria-label={hintTitle}
          >
            <button
              type="button"
              className="absolute inset-0 cursor-default border-0 bg-[rgba(0,20,40,0.04)] p-0 backdrop-blur-[14px] backdrop-saturate-[0.92] sm:backdrop-blur-[18px]"
              aria-label="关闭详情"
              onClick={closeLift}
            />
            <div
              className="relative z-10 w-full max-w-6xl px-1 sm:px-2"
              onClick={(e) => e.stopPropagation()}
            >
              {liftedCard}
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <div
      className={`relative z-0 flex min-h-0 w-full min-w-0 flex-col ${className}`}
    >
      {/* 抬起时仅保留占位，避免 children 双份挂载（如图表 id 冲突） */}
      <div
        ref={surfaceRef}
        tabIndex={lifted ? -1 : 0}
        className={`flex min-h-0 min-w-0 flex-1 flex-col outline-none transition-all duration-300 ease-out ${
          lifted
            ? "pointer-events-none invisible"
            : `ds-hover-panel ds-panel relative cursor-pointer p-2 active:scale-[0.995] focus-visible:ring-2 focus-visible:ring-[rgba(0,245,255,0.45)] ${panelClassName}`
        }`}
        style={{
          minHeight:
            lifted && placeholderH != null ? `${placeholderH}px` : undefined,
        }}
        role={lifted ? undefined : "button"}
        aria-hidden={lifted}
        aria-haspopup="dialog"
        onClick={() => {
          if (overlayMounted && !lifted) openLift();
        }}
        onKeyDown={onSurfaceKeyDown}
      >
        {!lifted ? children : null}
      </div>
      {portal}
    </div>
  );
}

/**
 * 顶部 Bento：按业务权重排布 ——
 * 第 1 行：支付(5) / 商品(4) / 会员(3) —— 支付最宽
 * 第 2 行：仓库(6) / 境外仓(3) / 采集(3) —— 仓配优先，采集收窄
 */
const bentoTopCards: Array<{
  title: string;
  primary: string;
  secondary: string;
  detail: string;
  spark: number[];
  hoverDetails: string[];
  bentoClass: string;
  panelShape: string;
}> = [
  {
    title: "支付中心数据",
    primary: "8,420 笔/分钟",
    secondary: "支付成功率 99.87%",
    detail: "渠道 QPS 峰值 2.1k · 争议单 0.04% · 平均验签 12ms",
    spark: [62, 60, 65, 63, 70, 74, 76, 80],
    hoverDetails: [
      "渠道健康度：Alipay 99.92% · Card 99.81% · Wallet 99.76%",
      "风控拦截可疑交易 184 笔 · 误杀申诉通过 12 笔",
      "对账差异单 6 笔 · 平均核销延迟 1.8s",
      "证书到期预警：渠道证书 2 张 ≤30 天",
      "3DS 挑战率 2.1% · 豁免命中后欺诈率 0.06%",
      "退款自动化通过率 94% · 人工复核队列 38 笔",
      "跨境收单 MID 轮换健康度 优 · 无异常冻结",
    ],
    bentoClass:
      "h-full min-h-[100px] lg:col-span-5 lg:min-h-[108px]",
    panelShape: "ds-shape-bento-pay",
  },
  {
    title: "商品数据",
    primary: "在售 SKU 12,480",
    secondary: "本周上新 386 款",
    detail: "待审商品 214 · 禁售命中 1.2% · 主图合规率 97.8%",
    spark: [55, 58, 52, 60, 72, 78, 85, 88],
    hoverDetails: [
      "类目 TOP3：家居 / 3C / 服饰（动销占比 58%）",
      "重复铺货检测命中 1,024 组 · 已合并 816",
      "敏感词拦截标题 412 条 · 图片 OCR 抽检 5%",
      "跨境属性缺失待补全 SKU 3,402",
      "近 7 日 SKU 动销率 64% · 滞销预警 1,842 SKU",
      "主图平均加载耗时 1.1s · 详情页跳出率 41%",
      "预售与现货占比 22% / 78% · 缺货取消率 0.9%",
    ],
    bentoClass:
      "h-full min-h-[100px] lg:col-span-4 lg:min-h-[108px]",
    panelShape: "ds-shape-bento-product",
  },
  {
    title: "会员商城数据",
    primary: "日活 48.6 万人",
    secondary: "7 日复购率 34.2%",
    detail: "新增会员 2,180 · 客诉闭环 98.6% · 购物车放弃率 61%",
    spark: [30, 38, 42, 45, 52, 58, 62, 71],
    hoverDetails: [
      "会员分层：M1 62% · M2 28% · M3+ 10%",
      "人均会话时长 4m12s · 搜索无结果率 2.1%",
      "优惠券核销率 44% · 积分兑换单 1,902",
      "Push 到达率 91% · 短信触达成功率 97.4%",
      "会员等级升级 1,104 人 · 降级 86 人（规则透明）",
      "积分池余额环比 +2.8% · 临期积分提醒 12,400 分",
      "企微社群活跃率 31% · 直播预约到场率 58%",
    ],
    bentoClass:
      "h-full min-h-[100px] lg:col-span-3 lg:min-h-[108px]",
    panelShape: "ds-shape-bento-member",
  },
  {
    title: "仓库数据",
    primary: "在库 186 万件",
    secondary: "库存周转 32 天",
    detail: "拣货及时率 99.1% · 爆仓预警 0 · 库位利用率 88%",
    spark: [48, 52, 50, 55, 58, 56, 60, 62],
    hoverDetails: [
      "华东主仓可用库容 12.4% · 华南冷链库温达标 100%",
      "今日入库单 4,820 · 出库单 5,102 · 差异单 3",
      "呆滞库存占比 2.1% · 已触发促销清仓 SKU 418",
      "AGV 任务队列峰值 1,240 · 设备 OEE 94%",
      "越库订单占比 18% · 截单后改址成功率 97%",
      "包装耗材损耗率 0.4% · 复核抽检通过率 99.6%",
      "夜班人效环比 +1.2% · 叉车充电峰谷调度已启用",
    ],
    bentoClass:
      "h-full min-h-[110px] lg:col-span-6 lg:min-h-[124px]",
    panelShape: "ds-shape-bento-warehouse",
  },
  {
    title: "境外仓数据",
    primary: "海外在库 42.8 万件",
    secondary: "目的国覆盖 38 个",
    detail: "平均上架时效 2.4 天 · 异常面单率 1.2% · 尾程 SLA 96%",
    spark: [35, 40, 38, 44, 48, 46, 52, 55],
    hoverDetails: [
      "美西 / 欧洲 / 东南亚节点负载 72% / 81% / 69%",
      "跨境调拨在途 12.6 万件 · 滞港预警 4 柜",
      "海外退货入仓完成率 97.4% · 质检一次通过 98.8%",
      "尾程渠道：UPS 42% · DHL 28% · 本地配 30%",
      "海外仓截单 SLA 达成 96.5% · 面单重打 112 单",
      "关税预缴差异 0.02% · 目的国查验率 1.1%",
      "跨境包装合规抽检 3.2% · 不合格已拦截 28 票",
    ],
    bentoClass:
      "h-full min-h-[106px] lg:col-span-3 lg:min-h-[124px]",
    panelShape: "ds-shape-bento-overseas",
  },
  {
    title: "采集系统数据",
    primary: "128.6 万条/日",
    secondary: "入库环比 +6.1%",
    detail: "任务成功率 99.4% · P95 延迟 38ms · 活跃采集规则 412 条",
    spark: [40, 52, 48, 61, 55, 70, 68, 82],
    hoverDetails: [
      "分片队列深度 1,840 · 峰值并发采集器 512",
      "脏数据回放成功率 99.91% · 死信队列 23 条",
      "华东/华南节点 CPU 均值 62% · 磁盘 IO 等待 3.2%",
      "近 24h 规则变更 7 次 · 回滚窗口内 0 次",
      "Schema 漂移检测 2 次 · 已自动对齐 2 次",
      "采集延迟 P99 41ms · 跨表 Join 物化任务 18 个",
      "数据质量评分 96.2 · 异常值人工复核队列 64",
    ],
    bentoClass:
      "h-full min-h-[102px] lg:col-span-3 lg:min-h-[118px]",
    panelShape: "ds-shape-bento-collect",
  },
];

const supplierHover = [
  "A/B 类供应商占比 62% / 38% · 战略供方 48 家",
  "本月现场稽核 34 次 · 整改闭环率 96%",
  "替代料审批平均耗时 14h · 紧急放行 6 单",
  "来料批次追溯扫码率 99.2%",
  "新供方准入在审 11 家 · 黑名单命中拦截 3 起",
  "采购订单准时率 96.8% · VMI 仓补货建议采纳 82%",
  "质量索赔闭环周期 5.2 天 · 争议仲裁中 4 单",
];

const franchiseeHover = [
  "单店月均人效 4.2 · 坪效指数环比 +3.1%",
  "督导问题单 172 条 · 已闭环 168",
  "加盟意向池累计 2,400+ · 本周到访客 186",
  "门店 POS 在线率 99.4% · 库存同步延迟 P95 8s",
  "同城配送覆盖门店 1,082 家 · 准时率 93.6%",
  "门店营销费用率中位数 6.2% · 异常预警 14 家",
  "加盟商培训完成率 89% · 考试一次通过率 76%",
];

const brandHover = [
  "国际品牌续签完成 44 家 · 新签 9 家",
  "商标侵权下架 SKU 128 · 申诉恢复 14",
  "联合打假案件在办 6 起 · 证据固证链完整率 100%",
  "品牌素材库调用 12.4 万次/周",
  "联名款 GMV 占比 8.4% · 授权区域冲突预警 0",
  "知产投诉平均响应 2.1h · 平台协同下架成功率 97%",
  "品牌 VI 抽检合格率 98.1% · 待整改门店 6 家",
];

const crossBorderChartHover = [
  "指数环比：Amazon +5.2 · TikTok +8.1 · Ozon −1.4",
  "各平台近 7 日退货率区间 1.8%～3.2%",
  "目的国 TOP：美 / 德 / 英 · 关税预审通过率 94%",
  "多平台库存联动同步成功率 99.1%",
  "广告 ROAS 中位数 3.8 · 曝光到成交转化 2.6%",
  "FBA/FBM 单量占比 71% / 29% · BuyBox 胜率 62%",
  "汇率对冲窗口内锁汇比例 54% · 汇损环比 −0.12%",
];

const mapPanelHover = [
  "北美节点负载 78% · 欧线舱位利用率 92%",
  "东南亚末端配送时效 P50 2.1 天 · 异常路由 14 条",
  "航空 / 海运 / 铁路单量占比 32% / 51% / 17%",
  "跨境轨迹回传完整率 98.6% · 清关单证一次过 91%",
  "目的港平均滞期 0.8 天 · 滞箱费争议单 5 笔",
  "中欧班列计划兑现率 88% · 换装口岸等待 P95 26h",
  "海外仓间调拨在途 4.2 万件 · 安全库存预警 9 条",
];

const blockchainHover = [
  "当日 Gas 补贴笔数 412 · 平均出块间隔 2.1s",
  "跨链锚定高度 18,294,102 · 验证节点在线 19/21",
  "冷钱包多签策略 3/5 · 日终对账差异 0 笔",
  "智能合约版本 v2.6 · 审计报告备案号 QX-2026-B08",
  "链上确权平均确认数 12 · 回滚事件 0",
  "供应链金融放款笔数 186 · 逾期率 0.3%",
  "预言机喂价偏差 P95 0.06% · 备用源切换 1 次",
];

const storeProductHover = [
  "近 7 日动销率 64% · 滞销 SKU TOP 类目：家居",
  "店铺违规预警 23 家 · 已申诉通过 11",
  "主图 A/B 实验进行中 86 场 · 优胜素材采纳率 72%",
  "仓配覆盖 182 城 · 次日达达成率 88%",
  "搜索 CTR 中位数 4.1% · 无结果搜索占比 2.0%",
  "商品视频覆盖率 58% · 详情页停留 P50 42s",
  "售后仅退款占比 37% · 纠纷介入率 0.6%",
];

/** 跨境 · 柱状：各平台近 7 日订单量指数（0–100，相对值，非金额） */
const platformBars = [
  { label: "AWS", value: 72 },
  { label: "TikTok", value: 88 },
  { label: "Ozon", value: 54 },
  { label: "Amazon", value: 95 },
  { label: "eBay", value: 61 },
  { label: "Shopify", value: 79 },
];

/** 环形：目的区域订单占比 */
const donutSegs = [
  { label: "北美", pct: 28 },
  { label: "欧洲", pct: 24 },
  { label: "东南亚", pct: 19 },
  { label: "其他", pct: 29 },
];

/** 跨境综合卡 · 顶部 KPI 条（演示） */
const crossBorderKpis = [
  { label: "综合指数", value: "82.4", sub: "周环比 +2.1" },
  { label: "覆盖平台", value: "6", sub: "全渠道并行" },
  { label: "指数峰值", value: "95", sub: "Amazon" },
  { label: "采样窗口", value: "7 日", sub: "滚动更新" },
];

const tickerItems = [
  "采集系统：规则 #R-204 命中异常 SKU 37 条，已自动复核",
  "支付中心：渠道 Alipay 验签耗时 P99 降至 19ms",
  "会员商城：会员等级 M3 以上用户停留时长 +12%",
  "仓库数据：华东主仓出库波次 #W-882 提前 12min 完成",
  "境外仓：美西 3PL 上架批次 ON-441 全量签收",
  "供应商：#S441 批次质检一次通过率 99.1%",
  "加盟商：华东区门店巡检完成 142/148 家",
  "区块链：当日确权哈希 1,248 笔，平均出块 2.1s",
  "店铺及商品：店铺 #ST88 待上架 SKU 12 个，图审排队 4",
  "跨境综合：美西干线准点率 97.2%，清关异常 6 单",
];

export function DataScreen() {
  const [now, setNow] = useState<Date | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="ds-grid-bg ds-fit-viewport relative flex min-h-screen w-full flex-col overflow-x-hidden p-1.5 text-[11px] sm:p-2 sm:text-[12px] lg:h-[100svh] lg:max-h-[100dvh] lg:overflow-hidden">
      <header className="relative z-10 mb-1.5 shrink-0 border-b border-[rgba(0,245,255,0.2)] pb-3 sm:pb-2">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00f5ff] to-transparent opacity-60" />
        <div className="grid w-full grid-cols-1 items-center gap-2 sm:grid-cols-[1fr_auto_1fr] sm:gap-4">
          <div className="hidden sm:block" aria-hidden />
          <h1 className="ds-glow-text text-center text-lg font-bold tracking-widest text-[#e8fbff] sm:text-xl">
            群兴综合数据大屏
          </h1>
          <time
            className="text-center font-mono text-xs text-[var(--ds-muted)] sm:text-right sm:justify-self-end sm:text-sm"
            dateTime={mounted && now ? now.toISOString() : undefined}
            suppressHydrationWarning
          >
            {mounted && now ? formatNow(now) : "—"}
          </time>
        </div>
      </header>

      {/* 顶部 Bento：支付/商品/会员 + 仓库/境外仓/采集 */}
      <section className="relative z-10 mb-1.5 grid shrink-0 grid-cols-2 gap-1.5 overflow-visible sm:gap-2 lg:grid-cols-12 lg:auto-rows-min">
        {bentoTopCards.map((c, i) => (
          <HoverInsightPanel
            key={c.title}
            className={`min-w-0 ${c.bentoClass}`}
            panelClassName={c.panelShape}
            extraLines={c.hoverDetails}
            overlayMounted={mounted}
          >
            <div className="mb-1 text-[10px] font-medium uppercase tracking-wider text-[var(--ds-muted)]">
              {c.title}
            </div>
            <div className="flex items-end justify-between gap-1.5">
              <div className="min-w-0 flex-1">
                <div className="font-mono text-sm font-semibold leading-tight text-[#00f5ff] sm:text-base">
                  {c.primary}
                </div>
                <div className="mt-1 space-y-0.5 text-[10px] leading-snug">
                  <div className="text-emerald-400">{c.secondary}</div>
                  <div className="text-[var(--ds-muted)]">{c.detail}</div>
                </div>
              </div>
              <Sparkline points={c.spark} gradientId={`ds-spark-top-${i}`} />
            </div>
          </HoverInsightPanel>
        ))}
      </section>

      <div className="relative z-10 grid min-h-0 flex-1 grid-cols-1 gap-1.5 overflow-hidden sm:gap-2 lg:grid-cols-12 lg:grid-rows-1 lg:items-stretch lg:gap-2 lg:overflow-hidden">
        {/* 左列：次要合作与合规（收窄） */}
        <aside className="flex min-h-0 flex-col gap-1.5 overflow-hidden lg:col-span-3 lg:h-full">
          <HoverInsightPanel
            extraLines={supplierHover}
            className="flex min-h-0 flex-[1.05] flex-col"
            panelClassName="ds-shape-aside-supplier"
            overlayMounted={mounted}
          >
            <h2 className="mb-1 border-l-2 border-[#00f5ff] pl-2 text-xs font-semibold text-[#e8fbff]">
              供应商数据
            </h2>
            <div className="font-mono text-xl font-bold leading-tight text-[#00f5ff]">
              合作 2,842 家
            </div>
            <p className="mt-1 text-[10px] text-[var(--ds-muted)]">
              验厂一次通过 98.2% · 平均交期{" "}
              <span className="font-mono text-[#00f5ff]">5.2</span> 天
            </p>
            <div className="mt-2 grid grid-cols-2 gap-1.5 text-[10px]">
              <div className="rounded-lg bg-[rgba(0,245,255,0.06)] p-1.5">
                <div className="text-[var(--ds-muted)]">来料不良率</div>
                <div className="font-mono text-[#00f5ff]">0.35%</div>
              </div>
              <div className="rounded-lg bg-[rgba(0,245,255,0.06)] p-1.5">
                <div className="text-[var(--ds-muted)]">准时交付</div>
                <div className="font-mono text-[#00f5ff]">97.6%</div>
              </div>
            </div>
          </HoverInsightPanel>
          <HoverInsightPanel
            extraLines={franchiseeHover}
            className="flex min-h-0 flex-[1.22] flex-col"
            panelClassName="ds-shape-aside-franchisee"
            overlayMounted={mounted}
          >
            <h2 className="mb-1 border-l-2 border-[#00f5ff] pl-2 text-xs font-semibold text-[#e8fbff]">
              加盟商数据
            </h2>
            <div className="font-mono text-xl font-bold leading-tight text-[#00f5ff]">
              门店 1,286 家
            </div>
            <p className="mt-1 text-[10px] text-[var(--ds-muted)]">
              本月新签 <span className="font-mono text-emerald-400">+42</span>{" "}
              · 督导任务完成率{" "}
              <span className="font-mono text-[#00f5ff]">94%</span>
            </p>
            <div className="mt-1.5 grid grid-cols-2 gap-1.5 text-[10px]">
              <div className="rounded-lg border border-[rgba(0,245,255,0.15)] p-1.5">
                <div className="text-[var(--ds-muted)]">培训结业</div>
                <div className="font-mono text-[#00f5ff]">1,108 人</div>
              </div>
              <div className="rounded-lg border border-[rgba(0,245,255,0.15)] p-1.5">
                <div className="text-[var(--ds-muted)]">合同续约率</div>
                <div className="font-mono text-[#00f5ff]">91%</div>
              </div>
            </div>
            <div className="mt-2 h-14 shrink-0">
              <Sparkline
                points={[20, 25, 22, 30, 35, 38, 42, 48]}
                gradientId="ds-spark-franchise"
              />
            </div>
            <p className="mt-1 text-center text-[10px] text-[var(--ds-muted)]">
              近 8 周门店活跃指数
            </p>
          </HoverInsightPanel>
          <HoverInsightPanel
            extraLines={brandHover}
            className="flex min-h-0 flex-[0.9] flex-col"
            panelClassName="ds-shape-aside-brand"
            overlayMounted={mounted}
          >
            <h2 className="mb-1 border-l-2 border-[#00f5ff] pl-2 text-xs font-semibold text-[#e8fbff]">
              品牌数据
            </h2>
            <div className="grid grid-cols-2 gap-1.5 text-[10px]">
              <div className="rounded-lg bg-[rgba(0,245,255,0.08)] p-1.5">
                <div className="text-[var(--ds-muted)]">授权品牌</div>
                <div className="font-mono text-base text-[#00f5ff]">186</div>
              </div>
              <div className="rounded-lg bg-[rgba(0,245,255,0.08)] p-1.5">
                <div className="text-[var(--ds-muted)]">证照临期预警</div>
                <div className="font-mono text-base text-[#fbbf24]">12</div>
              </div>
            </div>
            <p className="mt-1.5 text-[10px] leading-relaxed text-[var(--ds-muted)]">
              品牌违规处置 <span className="font-mono text-[#00f5ff]">0.08%</span>
              · 知产投诉闭环{" "}
              <span className="font-mono text-[#00f5ff]">156/162</span> 单
            </p>
          </HoverInsightPanel>
        </aside>

        {/* 中：跨境综合（主分析区最宽，占满纵向） */}
        <section className="flex min-h-0 flex-col gap-1.5 overflow-hidden lg:col-span-7 lg:h-full">
          <HoverInsightPanel
            extraLines={crossBorderChartHover}
            className="flex min-h-0 flex-[1.72] flex-col"
            panelClassName="ds-shape-main-chart"
            overlayMounted={mounted}
          >
            <h2 className="mb-0.5 border-l-2 border-[#00f5ff] pl-2 text-xs font-semibold text-[#e8fbff]">
              跨境综合数据 · 多平台对比
            </h2>
            <p className="mb-2 pl-2 text-[9px] leading-snug text-[var(--ds-muted)]">
              左：近 7 日各渠道订单量指数（相对值）｜右：目的区域订单占比
            </p>

            <div className="mb-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {crossBorderKpis.map((k) => (
                <div
                  key={k.label}
                  className="rounded-lg border border-[rgba(0,245,255,0.15)] bg-[rgba(0,28,52,0.45)] px-2 py-1.5"
                >
                  <div className="text-[9px] text-[var(--ds-muted)]">{k.label}</div>
                  <div className="font-mono text-sm font-semibold leading-tight text-[#00f5ff] sm:text-base">
                    {k.value}
                  </div>
                  <div className="mt-0.5 text-[9px] text-emerald-400/90">{k.sub}</div>
                </div>
              ))}
            </div>

            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[rgba(0,245,255,0.08)] px-2 py-0.5 text-[9px] text-[var(--ds-muted)]">
                指数口径：订单量相对值 · 已归一
              </span>
              <span className="rounded-md bg-[rgba(0,245,255,0.08)] px-2 py-0.5 text-[9px] text-[var(--ds-muted)]">
                更新：整点滚动
              </span>
              <span className="rounded-md bg-[rgba(0,245,255,0.08)] px-2 py-0.5 text-[9px] text-[var(--ds-muted)]">
                样本：全量店铺
              </span>
            </div>

            <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 md:grid-cols-2 md:items-stretch md:gap-4">
              <div className="flex min-h-0 flex-col gap-2">
                <div className="flex items-end justify-between gap-2">
                  <span className="text-[10px] font-medium text-[#e8fbff]">
                    各平台订单量指数
                  </span>
                  <span className="font-mono text-[9px] text-[var(--ds-muted)]">
                    刻度 0–100
                  </span>
                </div>
                <BarChart
                  showValues
                  tall
                  items={platformBars.map((b, i) => ({
                    ...b,
                    color: `linear-gradient(180deg, hsl(${160 + i * 15}, 90%, 55%), #004466)`,
                  }))}
                />
              </div>
              <div className="flex min-h-0 flex-col justify-between gap-2 md:min-h-[min(42vh,360px)] lg:min-h-[min(50vh,560px)]">
                <div className="text-[10px] font-medium text-[#e8fbff]">
                  目的区域订单占比
                </div>
                <Donut large segments={donutSegs} />
                <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                  <div className="rounded-lg border border-[rgba(0,245,255,0.12)] bg-[rgba(0,20,40,0.4)] p-2">
                    <div className="text-[var(--ds-muted)]">北美环比</div>
                    <div className="font-mono text-[#00f5ff]">+3.2%</div>
                  </div>
                  <div className="rounded-lg border border-[rgba(0,245,255,0.12)] bg-[rgba(0,20,40,0.4)] p-2">
                    <div className="text-[var(--ds-muted)]">欧洲环比</div>
                    <div className="font-mono text-[#00f5ff]">+1.8%</div>
                  </div>
                  <div className="rounded-lg border border-[rgba(0,245,255,0.12)] bg-[rgba(0,20,40,0.4)] p-2">
                    <div className="text-[var(--ds-muted)]">东南亚环比</div>
                    <div className="font-mono text-[#00f5ff]">+4.0%</div>
                  </div>
                  <div className="rounded-lg border border-[rgba(0,245,255,0.12)] bg-[rgba(0,20,40,0.4)] p-2">
                    <div className="text-[var(--ds-muted)]">其他环比</div>
                    <div className="font-mono text-[#fbbf24]">−0.6%</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(0,245,255,0.15)] pt-2">
              <p className="min-w-0 flex-1 text-[9px] leading-relaxed text-[var(--ds-muted)]">
                说明：指数越高表示近 7 日该平台订单量相对强度越大；环形图为各目的区域占比结构，可与左侧柱状联动观察。
              </p>
              <span className="shrink-0 rounded-md border border-[rgba(0,245,255,0.22)] px-2 py-0.5 font-mono text-[9px] text-[#00f5ff]">
                数据就绪
              </span>
            </div>
          </HoverInsightPanel>
          <HoverInsightPanel
            extraLines={mapPanelHover}
            className="relative flex min-h-0 flex-1 flex-col"
            panelClassName="ds-shape-main-map"
            overlayMounted={mounted}
          >
            <h2 className="mb-1 border-l-2 border-[#00f5ff] pl-2 text-xs font-semibold text-[#e8fbff]">
              全球物流与销售热力
            </h2>
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl border border-[rgba(0,245,255,0.15)] bg-[rgba(0,20,40,0.5)]">
              <svg
                className="absolute inset-0 h-full w-full opacity-90"
                viewBox="0 0 400 180"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden
              >
                <defs>
                  <pattern
                    id="ds-map-dots"
                    width="8"
                    height="8"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="1" cy="1" r="0.8" fill="rgba(0,245,255,0.12)" />
                  </pattern>
                </defs>
                <rect width="400" height="180" fill="url(#ds-map-dots)" />
                <path
                  d="M40 90 Q120 40 200 90 T360 90"
                  fill="none"
                  stroke="rgba(0,245,255,0.25)"
                  strokeWidth="1"
                />
                <path
                  d="M60 110 Q180 70 280 100"
                  fill="none"
                  stroke="rgba(0,245,255,0.2)"
                  strokeDasharray="4 4"
                />
                {[
                  [70, 55],
                  [180, 72],
                  [300, 68],
                  [220, 95],
                  [130, 100],
                ].map(([x, y], i) => (
                  <g key={i}>
                    <circle
                      cx={x}
                      cy={y}
                      r="6"
                      fill="rgba(0,245,255,0.15)"
                    />
                    <circle
                      cx={x}
                      cy={y}
                      r="3"
                      fill="#00f5ff"
                      style={{
                        filter: "drop-shadow(0 0 6px #00f5ff)",
                      }}
                    />
                  </g>
                ))}
              </svg>
              <div className="absolute bottom-2 right-2 rounded-lg bg-[rgba(0,35,55,0.72)] px-2 py-1 text-[10px] text-[var(--ds-muted)] backdrop-blur-sm">
                节点：北美 · 欧洲 · 中国 · 东南亚
              </div>
            </div>
            <div className="mt-1.5 grid grid-cols-3 gap-1 border-t border-[rgba(0,245,255,0.15)] pt-1.5 text-center text-[10px]">
              <div>
                <div className="text-[var(--ds-muted)]">干线准点率</div>
                <div className="font-mono text-[#00f5ff]">97.2%</div>
              </div>
              <div>
                <div className="text-[var(--ds-muted)]">清关平均耗时</div>
                <div className="font-mono text-[#00f5ff]">6.4 h</div>
              </div>
              <div>
                <div className="text-[var(--ds-muted)]">物流异常单</div>
                <div className="font-mono text-[#fbbf24]">86 笔</div>
              </div>
            </div>
          </HoverInsightPanel>
        </section>

        {/* 右：链路与店铺（窄栏，压缩仪表盘） */}
        <aside className="flex min-h-0 flex-col gap-1.5 overflow-hidden lg:col-span-2 lg:h-full">
          <HoverInsightPanel
            extraLines={blockchainHover}
            className="flex min-h-0 flex-1 flex-col"
            panelClassName="ds-shape-aside-chain"
            overlayMounted={mounted}
          >
            <h2 className="mb-2 border-l-2 border-[#00f5ff] pl-2 text-sm font-semibold text-[#e8fbff] lg:text-[13px]">
              供应商金融区块链数据
            </h2>
            <div className="mb-2 flex flex-col items-center justify-between gap-2 sm:flex-row sm:justify-around">
              <Gauge compact value={92} label="确权上链率" />
              <Gauge compact value={88} label="合约自动执行" />
            </div>
            <ProgressRow label="当日上链笔数" value="1,248" pct={78} />
            <div className="mt-2 space-y-2">
              <ProgressRow label="跨节点同步延迟 P95" value="210ms" pct={65} />
              <ProgressRow label="哈希校验失败重试队列" value="23 笔" pct={18} />
            </div>
          </HoverInsightPanel>
          <HoverInsightPanel
            extraLines={storeProductHover}
            className="flex min-h-0 flex-[1.15] flex-col"
            panelClassName="ds-shape-aside-store"
            overlayMounted={mounted}
          >
            <h2 className="mb-2 border-l-2 border-[#00f5ff] pl-2 text-sm font-semibold text-[#e8fbff]">
              店铺及商品数据
            </h2>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="rounded-lg border border-[rgba(0,245,255,0.2)] p-2">
                <div className="text-[var(--ds-muted)]">活跃店铺</div>
                <div className="font-mono text-xl text-[#00f5ff]">8,420</div>
              </div>
              <div className="rounded-lg border border-[rgba(0,245,255,0.2)] p-2">
                <div className="text-[var(--ds-muted)]">动销 SKU</div>
                <div className="font-mono text-xl text-[#00f5ff]">124,800</div>
              </div>
            </div>
            <p className="mt-2 text-[11px] text-[var(--ds-muted)]">
              待上架 <span className="font-mono text-[#fbbf24]">1,204</span> ·
              图审队列 <span className="font-mono text-[#00f5ff]">38</span> 单
            </p>
            <div className="mt-2 flex-1 space-y-2">
              <ProgressRow label="库存周转（次/年）" value="4.5" pct={72} />
              <ProgressRow label="商品信息完整度" value="96%" pct={96} />
              <ProgressRow label="店铺评分均值" value="4.7 / 5" pct={94} />
            </div>
          </HoverInsightPanel>
        </aside>
      </div>

      {/* 底部滚动 */}
      <footer className="relative z-10 mt-1.5 shrink-0 overflow-hidden border-t border-[rgba(0,245,255,0.28)] bg-[rgba(0,40,65,0.55)] py-1.5 backdrop-blur-md">
        <div className="ds-ticker flex whitespace-nowrap font-mono text-[10px] text-[var(--ds-muted)]">
          {[...tickerItems, ...tickerItems].map((line, i) => (
            <span key={i} className="mx-8 inline-block">
              <span className="text-[#00f5ff]">●</span> {line}
            </span>
          ))}
        </div>
      </footer>
    </div>
  );
}

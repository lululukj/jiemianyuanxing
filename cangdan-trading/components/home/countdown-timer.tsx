"use client";

import { useEffect, useState } from "react";

function formatRemaining(ms: number) {
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return [h, m, sec].map((n) => String(n).padStart(2, "0")).join(":");
}

type CountdownTimerProps = {
  endAt: number;
  className?: string;
};

/**
 * 首帧使用占位符，仅在 effect 后读当前时间，避免 SSR 与客户端首帧时间不一致。
 * 建议与 ClientOnly 同用，或仅在挂载后再挂载本组件。
 */
export function CountdownTimer({ endAt, className }: CountdownTimerProps) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (now === null) {
    return (
      <span className={`font-mono tabular-nums tracking-tight ${className ?? ""}`}>--:--:--</span>
    );
  }

  const remaining = Math.max(0, endAt - now);
  return (
    <span className={`font-mono tabular-nums tracking-tight ${className ?? ""}`}>
      {formatRemaining(remaining)}
    </span>
  );
}

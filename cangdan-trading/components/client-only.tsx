"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * 仅在浏览器挂载后渲染 children，fallback 参与 SSR 与首次水合，避免子树时间/环境差异导致 hydration mismatch。
 */
export function ClientOnly({
  children,
  fallback,
}: {
  children: ReactNode;
  fallback: ReactNode;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}

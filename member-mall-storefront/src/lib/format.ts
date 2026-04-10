/** 与 SSR 一致：显式 locale，避免服务端默认 en-US 与浏览器语言不一致导致 hydration 报错 */
const intFormatter = new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 0 });

export function formatInt(value: number): string {
  return intFormatter.format(value);
}

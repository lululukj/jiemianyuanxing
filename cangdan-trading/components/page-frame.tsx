import type { ReactNode } from "react";

type PageFrameProps = {
  title: string;
  description?: string;
  actions?: ReactNode;
  children?: ReactNode;
  wide?: boolean;
};

export function PageFrame({
  title,
  description,
  actions,
  children,
  wide,
}: PageFrameProps) {
  return (
    <div
      className={`mx-auto w-full px-4 py-8 sm:px-6 ${wide ? "max-w-6xl" : "max-w-4xl"}`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[#F5A623]">群兴集团</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A]">{title}</h1>
          {description ? (
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
          ) : null}
        </div>
        {actions ? <div className="shrink-0">{actions}</div> : null}
      </div>
      {children ? <div className="mt-8">{children}</div> : null}
    </div>
  );
}

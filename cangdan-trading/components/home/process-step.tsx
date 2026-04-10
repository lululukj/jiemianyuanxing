import type { ReactNode } from "react";

type ProcessStepProps = {
  step: string;
  title: string;
  description: string;
  icon: ReactNode;
};

export function ProcessStep({ step, title, description, icon }: ProcessStepProps) {
  return (
    <div className="relative flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
      <span className="absolute right-4 top-4 text-4xl font-bold tabular-nums text-slate-100">
        {step}
      </span>
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F172A] text-[#FF9D00]">
        <span className="h-7 w-7 [&>svg]:h-full [&>svg]:w-full">{icon}</span>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-[#0F172A]">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
    </div>
  );
}

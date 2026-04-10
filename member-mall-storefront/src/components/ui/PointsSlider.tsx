"use client";

type Props = {
  label: string;
  maxYuan: number;
  valueYuan: number;
  onChangeYuan: (v: number) => void;
  hint?: string;
};

export function PointsSlider({ label, maxYuan, valueYuan, onChangeYuan, hint }: Props) {
  const pct = maxYuan > 0 ? Math.round((valueYuan / maxYuan) * 100) : 0;
  const yen = "\u00A5";

  return (
    <div className="rounded-xl border border-zinc-200 bg-zinc-50/80 p-3 md:p-4">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
        <span className="text-sm font-medium text-zinc-800">{label}</span>
        <span className="text-sm tabular-nums text-amber-800">
          已选抵扣 {yen}
          {valueYuan} / 上限 {yen}
          {maxYuan}
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={maxYuan}
        step={1}
        value={valueYuan}
        onChange={(e) => onChangeYuan(Number(e.target.value))}
        className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-amber-600"
      />
      <div className="mt-1 flex justify-between text-[11px] text-zinc-500">
        <span>0</span>
        <span>{pct}% 已用额度</span>
        <span>
          {yen}
          {maxYuan}
        </span>
      </div>
      {hint ? <p className="mt-2 text-xs text-zinc-500">{hint}</p> : null}
    </div>
  );
}

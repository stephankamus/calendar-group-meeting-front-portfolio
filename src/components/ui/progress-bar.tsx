import { cn } from "@/lib/utils";

type ProgressBarProps = {
  value: number;
  max: number;
  highlighted?: boolean;
};

export function ProgressBar({ value, max, highlighted = false }: ProgressBarProps) {
  const percentage = max > 0 ? Math.max((value / max) * 100, value > 0 ? 10 : 0) : 0;

  return (
    <div className="h-3 w-full overflow-hidden rounded-full bg-stone-200/80">
      <div
        className={cn(
          "h-full rounded-full transition-[width] duration-300",
          highlighted ? "bg-emerald-500" : "bg-orange-500",
        )}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
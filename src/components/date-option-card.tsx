import { formatDateOption } from "@/lib/format";
import { cn } from "@/lib/utils";

type DateOptionCardProps = {
  startDateTime: string;
  endDateTime?: string;
  selected: boolean;
  onClick: () => void;
  disabled?: boolean;
};

export function DateOptionCard({
  startDateTime,
  endDateTime,
  selected,
  onClick,
  disabled = false,
}: DateOptionCardProps) {
  const formatted = formatDateOption(startDateTime, endDateTime);

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex w-full items-center gap-4 rounded-[1.5rem] border p-4 text-left transition",
        selected
          ? "border-orange-400 bg-orange-50 shadow-[0_16px_36px_rgba(234,88,12,0.14)]"
          : "border-white/75 bg-white/85 hover:border-orange-200 hover:bg-white",
        disabled ? "cursor-not-allowed opacity-60" : "",
      )}
    >
      <span
        className={cn(
          "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition",
          selected ? "border-orange-500 bg-orange-500" : "border-stone-300 bg-white",
        )}
      >
        <span className={cn("h-2.5 w-2.5 rounded-full bg-white", selected ? "opacity-100" : "opacity-0")} />
      </span>
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">{formatted.weekday}</p>
        <p className="text-base font-semibold text-stone-950">{formatted.dateLabel}</p>
        <p className="text-sm text-stone-600">{formatted.timeLabel}</p>
      </div>
    </button>
  );
}
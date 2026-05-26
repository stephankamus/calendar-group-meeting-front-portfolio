import { cn } from "@/lib/utils";
import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
  error?: string;
};

export function Input({ className, label, hint, error, id, ...props }: InputProps) {
  const inputId = id ?? props.name;

  return (
    <label className="flex w-full flex-col gap-2" htmlFor={inputId}>
      {label ? <span className="text-sm font-semibold text-stone-700">{label}</span> : null}
      <input
        id={inputId}
        className={cn(
          "min-h-12 rounded-[1.15rem] border border-white/75 bg-white/88 px-4 text-base text-stone-950 shadow-sm outline-none transition placeholder:text-stone-400 focus:border-orange-300 focus:ring-4 focus:ring-orange-100",
          error ? "border-red-300 focus:border-red-300 focus:ring-red-100" : "",
          className,
        )}
        {...props}
      />
      {error ? <span className="text-sm text-red-600">{error}</span> : null}
      {!error && hint ? <span className="text-sm text-stone-500">{hint}</span> : null}
    </label>
  );
}
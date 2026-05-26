import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[1.8rem] border border-white/75 bg-[rgba(255,255,255,0.82)] p-5 shadow-[0_20px_60px_rgba(28,25,23,0.08)] backdrop-blur",
        className,
      )}
      {...props}
    />
  );
}
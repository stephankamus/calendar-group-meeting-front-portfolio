import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "light-yellow";
type ButtonSize = "md" | "lg";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-stone-950 text-white shadow-[0_16px_30px_rgba(28,25,23,0.18)] hover:bg-stone-800 disabled:bg-stone-400",
  secondary:
    "border border-white/80 bg-white/85 text-stone-950 shadow-sm hover:bg-white disabled:text-stone-400",
  ghost: "bg-transparent text-stone-700 hover:bg-white/55 disabled:text-stone-400",
  "light-yellow": "border border-orange-200 bg-orange-50 px-4 !text-sm !font-semibold text-orange-800 shadow-sm transition hover:bg-orange-100",
};

const sizeStyles: Record<ButtonSize, string> = {
  md: "min-h-12 rounded-2xl px-4 text-sm",
  lg: "min-h-14 rounded-[1.3rem] px-5 text-base",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-semibold transition disabled:cursor-not-allowed cursor-pointer",
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    />
  );
}
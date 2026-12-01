import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-white hover:bg-ink-soft dark:bg-white dark:text-ink dark:hover:bg-slate-200",
  secondary:
    "bg-tulus-700 text-white hover:bg-tulus-800 dark:bg-[#255799] dark:hover:bg-[#3b72b8]",
  outline:
    "border border-slate-200/90 bg-white text-ink hover:border-slate-300 hover:bg-slate-50 dark:border-white/12 dark:bg-transparent dark:text-white dark:hover:bg-white/[0.05]",
  ghost:
    "text-ink-muted hover:bg-slate-100 hover:text-ink dark:text-white/70 dark:hover:bg-white/[0.06] dark:hover:text-white",
  danger: "bg-red-600 text-white hover:bg-red-700",
};

const sizes: Record<Size, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-2.5 text-sm",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { variant = "primary", size = "md", fullWidth, className = "", ...props },
    ref,
  ) => (
    <button
      ref={ref}
      className={`inline-flex items-center justify-center gap-2 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-tulus-500/40 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    />
  ),
);

Button.displayName = "Button";

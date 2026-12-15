"use client";
import { ButtonHTMLAttributes, forwardRef } from "react";
import { clsx } from "clsx";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "gold";
  size?: "sm" | "md" | "lg";
}
export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { className, variant = "primary", size = "md", ...rest }, ref
) {
  const v = {
    primary: "bg-arena-purple text-white hover:bg-violet-800 shadow-lg shadow-violet-500/30",
    secondary: "bg-white text-arena-midnight border border-violet-200 hover:border-arena-purple dark:bg-white/10 dark:text-white",
    ghost: "bg-transparent hover:bg-violet-100 dark:hover:bg-violet-900/30",
    danger: "bg-red-500 text-white hover:bg-red-600",
    gold: "bg-arena-gold text-arena-midnight hover:bg-yellow-400 font-bold",
  }[variant];
  const s = { sm: "px-3 py-1.5 text-sm", md: "px-5 py-2.5", lg: "px-7 py-3.5 text-lg" }[size];
  return (
    <button ref={ref}
      className={clsx("inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-arena-purple", v, s, className)}
      {...rest}
    />
  );
});

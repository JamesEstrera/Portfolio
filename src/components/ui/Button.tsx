
import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-cyan-400 text-[#061018] hover:bg-cyan-300 shadow-lg shadow-cyan-400/10",
    secondary:
      "border border-cyan-400/40 text-cyan-300 hover:bg-cyan-400/10",
    ghost:
      "text-slate-300 hover:bg-white/5 hover:text-cyan-300",
  };

  return (
    <button
      className={`inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

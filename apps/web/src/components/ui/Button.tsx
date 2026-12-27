import React from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "agent";
type ButtonSize = "sm" | "md" | "icon";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-ink text-app font-medium hover:bg-ink/90 active:bg-ink/80",
  secondary:
    "bg-surface text-ink border border-line hover:bg-surface/80 hover:border-ink-3/50",
  ghost:
    "bg-transparent text-ink-2 hover:bg-surface hover:text-ink",
  danger:
    "bg-danger/15 text-danger border border-danger/30 hover:bg-danger/25",
  agent:
    "bg-agent-soft text-agent border border-agent/40 hover:bg-agent/25",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-7 px-2.5 text-xs gap-1.5",
  md: "h-8 px-3 text-sm gap-2",
  icon: "h-7 w-7 p-0 justify-center",
};

export function Button({
  variant = "secondary",
  size = "md",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-control font-sans transition-colors cursor-pointer disabled:opacity-40 disabled:pointer-events-none select-none ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    />
  );
}

import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  err?: string;
}

export function Input({
  label,
  err,
  id,
  className = "",
  ...props
}: InputProps) {
  const inputId = id || props.name;

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-medium text-ink-2"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`h-8 w-full rounded-control border bg-surface px-3 text-sm text-ink placeholder:text-ink-3 transition-colors focus:outline-none ${
          err
            ? "border-danger focus:border-danger"
            : "border-line focus:border-agent hover:border-ink-3/50"
        } disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
        {...props}
      />
      {err && <span className="text-xs text-danger">{err}</span>}
    </div>
  );
}

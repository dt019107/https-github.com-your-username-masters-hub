import React from "react";

interface PillArrowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: "dark" | "outline" | "on-dark";
  arrowSrc?: string;
}

export function PillArrowButton({
  label,
  variant = "dark",
  arrowSrc,
  className = "",
  ...props
}: PillArrowButtonProps) {
  const styles =
    variant === "on-dark"
      ? "bg-white text-[#1c1c1e] hover:bg-[#f7f8fa]"
      : variant === "outline"
      ? "border border-[#c7cad5] bg-transparent text-[#1c1c1e] hover:bg-[#f7f8fa]"
      : "bg-[#1c1c1e] text-white hover:bg-[#2c2c34] active:bg-[#2c2c34]";

  return (
    <button
      type="button"
      className={`group inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-medium leading-[1.3] transition-colors duration-150 cursor-pointer ${styles} ${className}`}
      {...props}
    >
      <span>{label}</span>
      {arrowSrc ? (
        <img
          src={arrowSrc}
          alt=""
          className={`size-4 object-contain transition-transform duration-150 group-hover:translate-x-0.5 ${
            variant === "dark" ? "invert" : ""
          }`}
        />
      ) : (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="transition-transform duration-150 group-hover:translate-x-0.5"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      )}
    </button>
  );
}

interface PrimaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: "md" | "sm";
  variant?: "primary" | "on-dark";
}

export function PrimaryButton({
  children,
  size = "md",
  variant = "primary",
  className = "",
  ...props
}: PrimaryButtonProps) {
  const sizeStyles = size === "sm" ? "px-5 py-2.5 text-sm" : "px-6 py-3 text-sm";
  const colorStyles =
    variant === "on-dark"
      ? "bg-white text-[#1c1c1e] hover:bg-[#f7f8fa]"
      : "bg-[#1c1c1e] text-white hover:bg-[#2c2c34] active:bg-[#2c2c34] disabled:bg-[#e0e2e8] disabled:text-[#a5a8b5]";

  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center rounded-full font-medium leading-[1.3] transition-colors duration-150 cursor-pointer disabled:cursor-not-allowed ${sizeStyles} ${colorStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

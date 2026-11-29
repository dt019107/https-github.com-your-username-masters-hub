import React from "react";

interface SectionHeaderProps {
  title: React.ReactNode;
  subtitle?: string;
  align?: "center" | "left";
  maxWidthClass?: string;
}

export function SectionHeader({
  title,
  subtitle,
  align = "center",
  maxWidthClass = "max-w-[640px]",
}: SectionHeaderProps) {
  return (
    <div
      className={`flex flex-col gap-4 ${
        align === "center" ? "items-center text-center mx-auto" : "items-start text-left"
      } ${maxWidthClass}`}
    >
      <h2 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#1c1c1e]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg font-normal leading-[1.5] text-[#555a6a] max-w-[54ch]">
          {subtitle}
        </p>
      )}
    </div>
  );
}

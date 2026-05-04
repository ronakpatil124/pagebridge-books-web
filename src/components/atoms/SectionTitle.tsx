import React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SectionTitleProps {
  children: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  light?: boolean;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  children,
  subtitle,
  align = "center",
  className,
  light = false,
}) => {
  return (
    <div
      className={cn(
        "mb-12",
        align === "center" ? "text-center" : "text-left",
        className
      )}
    >
      {subtitle && (
        <p
          className={cn(
            "text-sm font-bold uppercase tracking-widest mb-2",
            light ? "text-brand-gold/80" : "text-brand-gold"
          )}
        >
          {subtitle}
        </p>
      )}
      <h2
        className={cn(
          "text-3xl md:text-4xl lg:text-5xl font-serif",
          light ? "text-white" : "text-brand-blue"
        )}
      >
        {children}
      </h2>
      <div
        className={cn(
          "h-1 w-20 mt-4 rounded-full",
          align === "center" ? "mx-auto" : "mr-auto",
          light ? "bg-white/30" : "bg-brand-gold"
        )}
      />
    </div>
  );
};

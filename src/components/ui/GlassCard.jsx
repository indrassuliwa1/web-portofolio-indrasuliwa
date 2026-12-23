import React from "react";
import { cn } from "../../utils/cn";

export default function GlassCard({ children, className = "", onClick, ...props }) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "rounded-xl border border-white/10 bg-white/[0.02]",
        onClick && "cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

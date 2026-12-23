import React from "react";
import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

export default function Button({
  children,
  variant = "primary", // primary | outline | ghost
  size = "md", // sm | md | lg
  icon: Icon,
  iconPosition = "left",
  className = "",
  onClick,
  disabled = false,
  type = "button",
  ...props
}) {
  const sizeStyles = {
    sm: "px-4 py-2 text-xs gap-2 rounded-lg",
    md: "px-5 py-2.5 text-sm gap-2 rounded-lg",
    lg: "px-6 py-3 text-sm gap-2 rounded-lg",
  };

  const variantStyles = {
    primary: "bg-white text-black hover:bg-neutral-200",
    outline: "border border-white/25 text-white hover:bg-white/10",
    ghost: "text-neutral-300 hover:text-white",
  };

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? undefined : { scale: 1.01 }}
      whileTap={disabled ? undefined : { scale: 0.99 }}
      transition={{ duration: 0.15 }}
      className={cn(
        "inline-flex items-center justify-center font-medium select-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/30",
        sizeStyles[size],
        variantStyles[variant] || variantStyles.primary,
        disabled && "opacity-40 cursor-not-allowed",
        className
      )}
      {...props}
    >
      {Icon && iconPosition === "left" && <Icon className="w-4 h-4 shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === "right" && <Icon className="w-4 h-4 shrink-0" />}
    </motion.button>
  );
}

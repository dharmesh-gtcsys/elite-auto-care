"use client";

import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";

type ServiceBadgeProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
};

export function ServiceBadge247({ className, size = "md" }: ServiceBadgeProps) {
  const sizes = {
    sm: "h-16 w-16 text-xs",
    md: "h-24 w-24 text-sm",
    lg: "h-32 w-32 text-base",
  };

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className={cn(
        "relative flex flex-col items-center justify-center rounded-full border-4 border-elite-silver bg-white shadow-lg",
        sizes[size],
        className,
      )}
    >
      <Clock className="mb-0.5 h-4 w-4 text-elite-red" aria-hidden />
      <span className="font-serif text-xl font-bold leading-none text-elite-red">24/7</span>
      <span className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-elite-navy">
        Service
      </span>
    </motion.div>
  );
}

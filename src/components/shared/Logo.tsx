import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  variant?: "default" | "light";
};

export function Logo({ className, variant = "default" }: LogoProps) {
  return (
    <Link href="/" className={cn("group inline-flex flex-col leading-none", className)}>
      <span className="font-serif text-2xl font-bold uppercase tracking-wide text-elite-red transition-colors group-hover:text-elite-red-dark md:text-3xl">
        Elite
      </span>
      <span
        className={cn(
          "text-sm font-semibold tracking-wide md:text-base",
          variant === "light" ? "text-white/90" : "text-elite-navy",
        )}
      >
        Auto Care
      </span>
    </Link>
  );
}

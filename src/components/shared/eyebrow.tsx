import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
};

export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "text-primary inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase",
        className,
      )}
    >
      <span aria-hidden="true" className="bg-primary size-1.5 rounded-full" />
      {children}
    </p>
  );
}

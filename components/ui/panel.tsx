import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface PanelProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: ReactNode;
}

export function Panel({ className, children, ...props }: PanelProps) {
  return (
    <div
      className={cn(
        "glass-panel rounded-2xl p-5 shadow-panel shadow-black/40",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

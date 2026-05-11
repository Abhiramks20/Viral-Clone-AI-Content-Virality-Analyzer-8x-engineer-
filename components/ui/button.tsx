import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-semibold transition-all focus-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-violet-500 via-indigo-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/30 hover:scale-[1.02] hover:shadow-violet-500/45",
        ghost:
          "border border-white/10 bg-white/[0.02] text-slate-100 hover:border-violet-300/40 hover:bg-violet-500/10",
        outline:
          "border border-violet-300/35 bg-transparent text-violet-100 hover:border-violet-200 hover:bg-violet-500/10",
        accent:
          "bg-gradient-to-r from-amber-300 to-amber-500 text-slate-950 shadow-lg shadow-amber-500/25 hover:brightness-105",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 rounded-lg px-3",
        lg: "h-12 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };

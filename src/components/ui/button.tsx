"use client";

import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-voxel-500/50 focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-voxel-600 to-magenta-500 text-white shadow-lg shadow-voxel-600/25 hover:shadow-voxel-600/40 hover:scale-[1.02] active:scale-[0.98]",
        secondary:
          "bg-surface text-foreground border border-card-border hover:bg-surface-hover hover:border-voxel-600/30",
        outline:
          "border border-voxel-600/30 text-voxel-300 hover:bg-voxel-600/10 hover:border-voxel-500/50",
        ghost:
          "text-muted hover:text-foreground hover:bg-surface",
        destructive:
          "bg-red-600/10 text-red-400 border border-red-500/20 hover:bg-red-600/20",
        electric:
          "bg-gradient-to-r from-electric-500 to-voxel-600 text-white shadow-lg shadow-electric-500/25 hover:shadow-electric-500/40 hover:scale-[1.02] active:scale-[0.98]",
        sparkle:
          "bg-gradient-to-r from-voxel-600 via-magenta-500 to-voxel-600 text-white shadow-lg shadow-magenta-500/25 bg-[length:200%_100%] hover:shadow-magenta-500/40 hover:animate-gradient-flow",
      },
      size: {
        default: "h-11 px-6 py-2 text-sm",
        sm: "h-9 px-4 text-xs",
        lg: "h-13 px-8 py-3 text-base",
        xl: "h-14 px-10 py-4 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, children, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };

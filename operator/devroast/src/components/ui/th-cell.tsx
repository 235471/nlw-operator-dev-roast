import React from "react";
import { cn } from "tailwind-variants";

interface ThCellProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const ThCell = React.forwardRef<HTMLDivElement, ThCellProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "font-mono text-xs text-text-tertiary uppercase tracking-wider",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);

ThCell.displayName = "ThCell";

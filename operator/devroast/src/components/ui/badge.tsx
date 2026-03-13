import React from "react";
import { cn, tv, type VariantProps } from "tailwind-variants";

const badgeVariants = tv({
  slots: {
    root: "inline-flex items-center gap-2",
    dot: "block h-2 w-2 rounded-full",
    label: "font-mono text-xs",
  },
  variants: {
    severity: {
      critical: {
        dot: "bg-accent-red",
        label: "text-accent-red",
      },
      warning: {
        dot: "bg-accent-amber",
        label: "text-accent-amber",
      },
      good: {
        dot: "bg-accent-green",
        label: "text-accent-green",
      },
    },
    size: {
      sm: {
        dot: "h-1.5 w-1.5",
        label: "text-[11px]",
      },
      default: {
        dot: "h-2 w-2",
        label: "text-xs",
      },
      lg: {
        dot: "h-2.5 w-2.5",
        label: "text-[13px]",
      },
    },
  },
  defaultVariants: {
    severity: "good",
    size: "default",
  },
});

type BadgeVariants = VariantProps<typeof badgeVariants>;

interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    BadgeVariants {
  label?: string;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ severity, size, label, className, children, ...props }, ref) => {
    const { root, dot, label: labelSlot } = badgeVariants({ severity, size });

    return (
      <span ref={ref} className={cn(root(), className)} {...props}>
        <span className={dot()} />
        <span className={labelSlot()}>{children ?? label}</span>
      </span>
    );
  },
);

Badge.displayName = "Badge";

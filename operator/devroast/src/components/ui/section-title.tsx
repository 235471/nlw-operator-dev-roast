import React from "react";
import { cn, tv, type VariantProps } from "tailwind-variants";

const sectionTitleVariants = tv({
  slots: {
    root: "flex items-center gap-2",
    slash: "font-mono font-bold text-accent-green",
    label: "font-mono font-bold text-text-primary",
  },
  variants: {
    size: {
      sm: {
        slash: "text-xs",
        label: "text-xs",
      },
      default: {
        slash: "text-sm",
        label: "text-sm",
      },
      lg: {
        slash: "text-2xl",
        label: "text-2xl",
      },
    },
  },
  defaultVariants: {
    size: "default",
  },
});

type SectionTitleVariants = VariantProps<typeof sectionTitleVariants>;

interface SectionTitleProps
  extends React.HTMLAttributes<HTMLDivElement>,
    SectionTitleVariants {
  label: string;
}

export const SectionTitle = React.forwardRef<HTMLDivElement, SectionTitleProps>(
  ({ label, size, className, ...props }, ref) => {
    const slots = sectionTitleVariants({ size });

    return (
      <div ref={ref} className={cn(slots.root(), className)} {...props}>
        <span className={slots.slash()}>{"//"}</span>
        <span className={slots.label()}>{label}</span>
      </div>
    );
  },
);

SectionTitle.displayName = "SectionTitle";

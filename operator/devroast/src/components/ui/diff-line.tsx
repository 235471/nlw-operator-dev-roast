import React from "react";
import { cn, tv, type VariantProps } from "tailwind-variants";

const diffLineVariants = tv({
  slots: {
    root: "flex items-center gap-2 px-4 py-2 w-full font-mono text-[13px]",
    prefix: "",
    code: "",
  },
  variants: {
    type: {
      added: {
        root: "bg-[#0A1A0F]",
        prefix: "text-accent-green",
        code: "text-text-primary",
      },
      removed: {
        root: "bg-[#1A0A0A]",
        prefix: "text-accent-red",
        code: "text-text-secondary",
      },
      context: {
        root: "bg-transparent",
        prefix: "text-text-tertiary",
        code: "text-text-secondary",
      },
    },
  },
  defaultVariants: {
    type: "context",
  },
});

type DiffLineVariants = VariantProps<typeof diffLineVariants>;

interface DiffLineProps
  extends React.HTMLAttributes<HTMLDivElement>,
    DiffLineVariants {
  code: string;
}

const prefixMap = {
  added: "+",
  removed: "-",
  context: " ",
} as const;

export const DiffLine = React.forwardRef<HTMLDivElement, DiffLineProps>(
  ({ type = "context", code, className, ...props }, ref) => {
    const slots = diffLineVariants({ type });

    return (
      <div ref={ref} className={cn(slots.root(), className)} {...props}>
        <span className={slots.prefix()}>{prefixMap[type ?? "context"]}</span>
        <span className={slots.code()}>{code}</span>
      </div>
    );
  },
);

DiffLine.displayName = "DiffLine";

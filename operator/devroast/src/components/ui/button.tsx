import React from "react";
import { cn, tv, type VariantProps } from "tailwind-variants";

const buttonVariants = tv({
  base: "inline-flex items-center justify-center font-mono transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-focus disabled:pointer-events-none disabled:opacity-50",
  variants: {
    variant: {
      primary: "bg-accent-green text-bg-page font-medium",
      secondary:
        "border border-border-primary bg-transparent text-text-primary font-normal",
      link: "border border-border-primary bg-transparent text-text-secondary font-normal",
      ghost: "bg-transparent text-text-secondary hover:text-text-primary",
      destructive: "bg-accent-red text-white font-medium",
    },
    size: {
      default: "px-6 py-2.5 text-[13px]",
      sm: "px-4 py-2 text-xs",
      lg: "px-8 py-3 text-sm",
      icon: "h-9 w-9",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "default",
  },
});

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";

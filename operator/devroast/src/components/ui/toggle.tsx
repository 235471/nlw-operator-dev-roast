"use client";

import React from "react";
import { cn, tv } from "tailwind-variants";

const toggleVariants = tv({
  slots: {
    root: "inline-flex items-center gap-3 cursor-pointer select-none",
    track:
      "relative flex items-center w-10 h-[22px] rounded-full p-[3px] transition-colors duration-200",
    knob: "block h-4 w-4 rounded-full transition-transform duration-200",
    label: "font-mono text-xs",
  },
  variants: {
    checked: {
      true: {
        track: "bg-accent-green justify-end",
        knob: "bg-bg-page",
        label: "text-accent-green",
      },
      false: {
        track: "bg-border-primary justify-start",
        knob: "bg-text-secondary",
        label: "text-text-secondary",
      },
    },
  },
  defaultVariants: {
    checked: false,
  },
});

interface ToggleProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  className?: string;
}

export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  ({ checked = false, onCheckedChange, label, className, ...props }, ref) => {
    const {
      root,
      track,
      knob,
      label: labelSlot,
    } = toggleVariants({
      checked,
    });

    return (
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        ref={ref}
        className={cn(root(), className)}
        onClick={() => onCheckedChange?.(!checked)}
        {...props}
      >
        <span className={track()}>
          <span className={knob()} />
        </span>
        {label && <span className={labelSlot()}>{label}</span>}
      </button>
    );
  },
);

Toggle.displayName = "Toggle";

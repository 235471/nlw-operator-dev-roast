import React from "react";
import { cn, tv } from "tailwind-variants";
import { Badge } from "./badge";

const analysisCardVariants = tv({
  slots: {
    root: "flex flex-col gap-3 border border-border-primary p-5 w-full max-w-[480px]",
    header: "flex items-center gap-2",
    title: "font-mono text-[13px] text-text-primary",
    description: "font-body text-xs text-text-secondary leading-relaxed",
  },
});

type Severity = "critical" | "warning" | "good";

// 1. Root Container
export const AnalysisCardRoot = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const slots = analysisCardVariants();
  return <div ref={ref} className={cn(slots.root(), className)} {...props} />;
});
AnalysisCardRoot.displayName = "AnalysisCardRoot";

// 2. Header (contains badge/icons)
export const AnalysisCardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const slots = analysisCardVariants();
  return <div ref={ref} className={cn(slots.header(), className)} {...props} />;
});
AnalysisCardHeader.displayName = "AnalysisCardHeader";

// 3. Title Typography
export const AnalysisCardTitle = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => {
  const slots = analysisCardVariants();
  return <span ref={ref} className={cn(slots.title(), className)} {...props} />;
});
AnalysisCardTitle.displayName = "AnalysisCardTitle";

// 4. Description Typography
export const AnalysisCardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => {
  const slots = analysisCardVariants();
  return (
    <p ref={ref} className={cn(slots.description(), className)} {...props} />
  );
});
AnalysisCardDescription.displayName = "AnalysisCardDescription";

export const AnalysisCard = {
  Root: AnalysisCardRoot,
  Header: AnalysisCardHeader,
  Title: AnalysisCardTitle,
  Description: AnalysisCardDescription,
};

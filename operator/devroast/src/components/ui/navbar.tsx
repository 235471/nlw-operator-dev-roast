import React from "react";
import { cn, tv } from "tailwind-variants";

const navbarVariants = tv({
  slots: {
    root: "flex items-center w-full h-14 px-6 bg-bg-page border-b border-border-primary",
    logo: "flex items-center gap-2",
    prompt: "font-mono text-xl font-bold text-accent-green",
    name: "font-mono text-lg font-medium text-text-primary",
    spacer: "flex-1",
    links: "flex items-center gap-6",
    link: "font-mono text-[13px] text-text-secondary hover:text-text-primary transition-colors cursor-pointer",
  },
});

interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  brandName?: string;
  children?: React.ReactNode;
}

export const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
  ({ brandName = "devroast", className, children, ...props }, ref) => {
    const slots = navbarVariants();

    return (
      <nav ref={ref} className={cn(slots.root(), className)} {...props}>
        <div className={slots.logo()}>
          <span className={slots.prompt()}>&gt;</span>
          <span className={slots.name()}>{brandName}</span>
        </div>
        <span className={slots.spacer()} />
        <div className={slots.links()}>{children}</div>
      </nav>
    );
  },
);

Navbar.displayName = "Navbar";

/* ── NavLink sub-component ──────────────────── */

interface NavLinkProps extends React.HTMLAttributes<HTMLSpanElement> {
  href?: string;
}

export const NavLink = React.forwardRef<HTMLSpanElement, NavLinkProps>(
  ({ className, children, ...props }, ref) => {
    const slots = navbarVariants();

    return (
      <span ref={ref} className={cn(slots.link(), className)} {...props}>
        {children}
      </span>
    );
  },
);

NavLink.displayName = "NavLink";

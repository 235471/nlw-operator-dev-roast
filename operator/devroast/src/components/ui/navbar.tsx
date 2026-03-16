import React from "react";
import Link from "next/link";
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
  brandHref?: string;
  children?: React.ReactNode;
}

export const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
  (
    { brandName = "devroast", brandHref = "/", className, children, ...props },
    ref,
  ) => {
    const slots = navbarVariants();

    return (
      <nav ref={ref} className={cn(slots.root(), className)} {...props}>
        <Link href={brandHref} className={slots.logo()}>
          <span className={slots.prompt()}>&gt;</span>
          <span className={slots.name()}>{brandName}</span>
        </Link>
        <span className={slots.spacer()} />
        <div className={slots.links()}>{children}</div>
      </nav>
    );
  },
);

Navbar.displayName = "Navbar";

/* ── NavLink sub-component ──────────────────── */

interface NavLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

export const NavLink = React.forwardRef<HTMLAnchorElement, NavLinkProps>(
  ({ className, children, href, ...props }, ref) => {
    const slots = navbarVariants();

    return (
      <Link
        ref={ref}
        href={href}
        className={cn(slots.link(), className)}
        {...props}
      >
        {children}
      </Link>
    );
  },
);

NavLink.displayName = "NavLink";

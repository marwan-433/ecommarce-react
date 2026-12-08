import Link from "next/link";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "Brands", href: "/brands" },
  { label: "Orders", href: "/allorders" },
];

type NavbarLinksProps = {
  className?: string;
  linkClassName?: string;
  onLinkClick?: () => void;
};

export function NavbarLinks({
  className,
  linkClassName,
  onLinkClick,
}: NavbarLinksProps) {
  return (
    <nav aria-label="Main navigation" className={className}>
      {links.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          onClick={onLinkClick}
          className={cn(
            "rounded-md px-3 py-2 text-sm font-medium text-foreground/75 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            linkClassName,
          )}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}

import { Link } from "../../../link";
import { cn } from "../../../cn";

export type NavItem = {
  /** Address of the link. The page under it also counts as current: `/news` for `/news/1`. */
  href: string;
  /** Text of the link. */
  label: string;
};

type NavMenuProps = {
  /** Name of this navigation for screen readers. */
  label: string;
  /** The links, in order. */
  items: NavItem[];
  /** Path of the current page, for example from `usePathname()`. Its link is highlighted. */
  pathname?: string;
};

const isCurrent = (href: string, pathname?: string) =>
  pathname !== undefined && (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

/**
 * A row of links for the main menu. Marks the current page.
 * @example
 * <NavMenu label="Main" pathname="/about" items={[{ href: "/", label: "Home" }, { href: "/about", label: "About" }]} />
 */
const NavMenu = ({ label, items, pathname }: NavMenuProps) => (
  <nav aria-label={label} className="relative flex gap-1 overflow-x-auto py-2 text-sm">
    {items.map(({ href, label: text }) => {
      const current = isCurrent(href, pathname);
      return (
        <Link
          key={href}
          href={href}
          aria-current={current ? "page" : undefined}
          className={cn(
            "rounded-full px-4 py-1.5 font-medium whitespace-nowrap transition-colors",
            current ? "bg-primary-soft text-primary-hover" : "text-foreground hover:bg-muted hover:text-heading",
          )}
        >
          {text}
        </Link>
      );
    })}
  </nav>
);

export default NavMenu;

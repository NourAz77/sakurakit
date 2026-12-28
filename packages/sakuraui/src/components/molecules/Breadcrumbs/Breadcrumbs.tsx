import { Link } from "../../../link";
import { Icon } from "../../atoms";

type BreadcrumbsProps = {
  /** Name of this navigation for screen readers. */
  label: string;
  /** The pages, in order. Leave out `href` for the current page. */
  items: {
    /** Address of the page. Leave it out for the current page. */
    href?: string;
    /** Name of the page. */
    label: string;
  }[];
};

/**
 * The path to the current page.
 * @example
 * <Breadcrumbs label="Path" items={[{ label: "Home", href: "/" }, { label: "About" }]} />
 */
const Breadcrumbs = ({ label, items }: BreadcrumbsProps) => (
  <nav aria-label={label}>
    <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
      {items.map((item, index) => (
        <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
          {index > 0 && <Icon name="arrow" size={12} className="opacity-60" />}
          {item.href ? (
            <Link href={item.href} className="hover:text-primary-hover">
              {item.label}
            </Link>
          ) : (
            <span aria-current="page" className="font-medium text-heading">
              {item.label}
            </span>
          )}
        </li>
      ))}
    </ol>
  </nav>
);

export default Breadcrumbs;

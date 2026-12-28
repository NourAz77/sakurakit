import { Icon } from "../../atoms";
import { Link } from "../../../link";
import { cn } from "../../../cn";

type PaginationProps = {
  /** The current page. The first one is 1. */
  page: number;
  /** How many pages there are. */
  totalPages: number;
  /** Returns the address of a page. */
  href: (page: number) => string;
  /** Name of this navigation for screen readers. */
  label: string;
  /** Text of the previous arrow for screen readers. */
  previousLabel: string;
  /** Text of the next arrow for screen readers. */
  nextLabel: string;
};

const pagesAround = (page: number, total: number): (number | "gap")[] => {
  const wanted = new Set([1, total, page - 1, page, page + 1].filter((value) => value >= 1 && value <= total));
  const sorted = [...wanted].sort((a, b) => a - b);
  return sorted.flatMap((value, index) => (index > 0 && value - sorted[index - 1] > 1 ? ["gap" as const, value] : [value]));
};

const itemClass = "grid h-9 min-w-9 place-items-center rounded-sm border px-3 text-sm font-semibold transition-colors";

/**
 * Links to the pages of a long list. Shows nothing when there is only one page.
 * @example
 * <Pagination page={2} totalPages={9} href={(page) => `/news/${page}`} label="Pages" previousLabel="Previous" nextLabel="Next" />
 */
const Pagination = ({ page, totalPages, href, label, previousLabel, nextLabel }: PaginationProps) => {
  if (totalPages <= 1) return null;
  const disabled = "pointer-events-none border-border text-muted-foreground opacity-50";
  const idle = "border-border bg-surface text-foreground hover:border-primary hover:text-primary-hover";

  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href={href(Math.max(page - 1, 1))} aria-label={previousLabel} aria-disabled={page === 1} className={cn(itemClass, page === 1 ? disabled : idle)}>
            <Icon name="arrow" size={16} className="rotate-180" />
          </Link>
        </li>
        {pagesAround(page, totalPages).map((value, index) =>
          value === "gap" ? (
            <li key={`gap-${index}`} aria-hidden className="px-1 text-muted-foreground">
              …
            </li>
          ) : (
            <li key={value}>
              <Link
                href={href(value)}
                aria-current={value === page ? "page" : undefined}
                className={cn(itemClass, value === page ? "border-transparent bg-brand text-primary-foreground" : idle)}
              >
                {value}
              </Link>
            </li>
          ),
        )}
        <li>
          <Link
            href={href(Math.min(page + 1, totalPages))}
            aria-label={nextLabel}
            aria-disabled={page === totalPages}
            className={cn(itemClass, page === totalPages ? disabled : idle)}
          >
            <Icon name="arrow" size={16} />
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;

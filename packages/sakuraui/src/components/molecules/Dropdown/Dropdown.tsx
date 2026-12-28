"use client";

import { useEffect, useId, useRef, useState } from "react";
import { buttonClasses, type ButtonVariant, Icon } from "../../atoms";
import { Link } from "../../../link";
import { cn } from "../../../cn";

export type DropdownItem = {
  /** Text of the link. */
  label: string;
  /** Address of the link. */
  href: string;
  /** Adds a line above this link. */
  divider?: boolean;
};

type DropdownProps = {
  /** Text of the button. */
  label: string;
  /** The links. Each label must be different. */
  items: DropdownItem[];
  /**
   * The look of the button, the same as for `Button`.
   * @default "secondary"
   */
  variant?: ButtonVariant;
  /**
   * Which side of the button the menu lines up with. Follows the reading direction.
   * @default "start"
   */
  align?: "start" | "end";
};

/**
 * A button that opens a menu of links.
 * @example
 * <Dropdown label="Menu" items={[{ label: "Profile", href: "/profile" }]} />
 */
const Dropdown = ({ label, items, variant = "secondary", align = "start" }: DropdownProps) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !ref.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative inline-block">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className={buttonClasses(variant)}
      >
        {label}
        <Icon name="chevronDown" size={16} className={cn("transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <ul
          id={menuId}
          className={cn(
            "absolute z-30 mt-1 min-w-48 rounded-sm border border-border bg-surface py-1 text-sm shadow-lift",
            align === "end" ? "end-0" : "start-0",
          )}
        >
          {items.map((item) => (
            <li key={item.label} className={cn(item.divider && "mt-1 border-t border-border pt-1")}>
              <Link href={item.href} onClick={() => setOpen(false)} className="block px-4 py-2 text-foreground hover:bg-muted hover:text-heading">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;

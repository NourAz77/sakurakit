"use client";

import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from "react";
import { cn } from "../../../cn";

export type TabItem = {
  /** A different id for each tab. */
  id: string;
  /** Text of the tab. */
  label: string;
  /** What appears when the tab is open. */
  content: ReactNode;
};

type TabsProps = {
  /** Name of the tabs for screen readers. */
  label: string;
  /** The tabs, in order. */
  items: TabItem[];
  /** The `id` of the tab that starts open. Without it, the first one. */
  defaultTab?: string;
  /** Extra CSS classes for the component. */
  className?: string;
};

/**
 * Tabs that show one content at a time. The arrow keys work too.
 * @example
 * <Tabs label="Details" items={[{ id: "one", label: "One", content: "First" }]} />
 */
const Tabs = ({ label, items, defaultTab, className }: TabsProps) => {
  const [active, setActive] = useState(defaultTab ?? items[0]?.id);
  const baseId = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKey = (event: KeyboardEvent, index: number) => {
    const rtl = document.documentElement.dir === "rtl";
    const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[event.key];
    const target = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : step ? (index + step + items.length) % items.length : null;
    if (target === null) return;
    event.preventDefault();
    setActive(items[target].id);
    refs.current[target]?.focus();
  };

  return (
    <div className={className}>
      <div role="tablist" aria-label={label} className="flex gap-1 overflow-x-auto border-b border-border">
        {items.map((item, index) => {
          const selected = item.id === active;
          return (
            <button
              key={item.id}
              ref={(node) => {
                refs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(item.id)}
              onKeyDown={(event) => handleKey(event, index)}
              className={cn(
                "-mb-px border-b-2 px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors",
                "focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary",
                selected ? "border-primary text-heading" : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`${baseId}-panel-${item.id}`}
          aria-labelledby={`${baseId}-tab-${item.id}`}
          hidden={item.id !== active}
          tabIndex={0}
          className="pt-4 focus-visible:outline-none"
        >
          {item.content}
        </div>
      ))}
    </div>
  );
};

export default Tabs;

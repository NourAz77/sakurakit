import type { ReactNode } from "react";
import { cn } from "../../../cn";

export type DataTableColumn<T> = {
  /** A different key for each column. */
  key: string;
  /** Title of the column. */
  header: string;
  /** Returns what to show for a row. */
  cell: (row: T) => ReactNode;
  /** Side the text lines up with. Use `end` for numbers. Without it, `start`. */
  align?: "start" | "end";
};

type DataTableProps<T> = {
  /** Description of the table for screen readers. It is not shown. */
  caption?: string;
  /** The columns, in order. */
  columns: DataTableColumn<T>[];
  /** The data, one item per row. */
  rows: T[];
  /** Returns a different text for each row, such as its id. */
  rowKey: (row: T) => string;
  /**
   * Colors every second row.
   * @default false
   */
  striped?: boolean;
};

/**
 * A table made from a list of rows. Scrolls sideways on small screens.
 * @example
 * <DataTable
 *   columns={[{ key: "name", header: "Name", cell: (row) => row.name }]}
 *   rows={[{ name: "Tea" }, { name: "Cake" }]}
 *   rowKey={(row) => row.name}
 * />
 */
const DataTable = <T,>({ caption, columns, rows, rowKey, striped = false }: DataTableProps<T>) => (
  <div className="relative overflow-x-auto rounded-sm border border-border bg-surface text-foreground">
    <table className="w-full min-w-[32rem] text-sm">
      {caption && <caption className="sr-only">{caption}</caption>}
      <thead className="bg-muted text-heading">
        <tr>
          {columns.map((column) => (
            <th key={column.key} scope="col" className={cn("px-4 py-3 font-semibold", column.align === "end" ? "text-end" : "text-start")}>
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {rows.map((row) => (
          <tr key={rowKey(row)} className={cn("transition-colors hover:bg-primary-soft/60", striped && "even:bg-muted/50")}>
            {columns.map((column) => (
              <td key={column.key} className={cn("px-4 py-3", column.align === "end" && "text-end tabular-nums")}>
                {column.cell(row)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default DataTable;

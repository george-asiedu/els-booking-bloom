import * as React from "react";

import { LayoutGrid, Rows3 } from "lucide-react";

import { cn } from "@/lib/utils";

// One choice for the whole app, remembered on this device: tables as rows, or
// as cards. Until someone picks, phones get cards and bigger screens get rows.
type View = "table" | "cards";
const VIEW_KEY = "zuri-table-view";
const listeners = new Set<() => void>();
const readView = (): View | null => {
  try {
    const v = localStorage.getItem(VIEW_KEY);
    return v === "table" || v === "cards" ? v : null;
  } catch {
    return null;
  }
};
const setView = (v: View) => {
  try {
    localStorage.setItem(VIEW_KEY, v);
  } catch {
    /* private mode: it applies until the page is reloaded */
  }
  memo = v;
  listeners.forEach((l) => l());
};
let memo: View | null = null;
const subscribe = (l: () => void) => {
  listeners.add(l);
  const mq = window.matchMedia("(max-width: 767px)");
  mq.addEventListener("change", l);
  return () => {
    listeners.delete(l);
    mq.removeEventListener("change", l);
  };
};
const snapshot = (): View => memo ?? readView() ?? (window.matchMedia("(max-width: 767px)").matches ? "cards" : "table");
const useTableView = () => React.useSyncExternalStore(subscribe, snapshot, () => "table" as View);

// Cards show each value with its column name, read from the header row.
const labelCells = (table: HTMLTableElement) => {
  const head = table.tHead?.rows[table.tHead.rows.length - 1];
  if (!head) return;
  const labels: string[] = [];
  for (const th of Array.from(head.cells)) {
    for (let i = 0; i < th.colSpan; i++) labels.push((th.textContent || "").trim());
  }
  for (const body of Array.from(table.tBodies)) {
    for (const row of Array.from(body.rows)) {
      let col = 0;
      for (const cell of Array.from(row.cells)) {
        const label = cell.colSpan > 1 ? "" : (labels[col] ?? "");
        if (cell.getAttribute("data-label") !== label) cell.setAttribute("data-label", label);
        col += cell.colSpan;
      }
    }
  }
};

const ViewSwitch = ({ view }: { view: View }) => (
  <div role="group" aria-label="Show as" className="flex justify-end gap-1 border-b border-border px-2 py-1.5">
    {(
      [
        ["table", "Rows", Rows3],
        ["cards", "Cards", LayoutGrid],
      ] as const
    ).map(([v, label, Icon]) => (
      <button
        key={v}
        type="button"
        aria-pressed={view === v}
        onClick={() => setView(v)}
        className={cn(
          "inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
          view === v && "bg-accent text-foreground",
        )}
      >
        <Icon className="h-3.5 w-3.5" aria-hidden />
        {label}
      </button>
    ))}
  </div>
);

const Table = React.forwardRef<
  HTMLTableElement,
  React.HTMLAttributes<HTMLTableElement> & {
    /** false keeps it a plain table with no Rows/Cards switch. */
    views?: boolean;
  }
>(({ className, views = true, ...props }, ref) => {
  const view = useTableView();
  const inner = React.useRef<HTMLTableElement | null>(null);
  React.useImperativeHandle(ref, () => inner.current as HTMLTableElement);
  const cards = views && view === "cards";

  React.useEffect(() => {
    const t = inner.current;
    if (!t || !views) return;
    labelCells(t);
    const mo = new MutationObserver(() => labelCells(t));
    mo.observe(t, { childList: true, subtree: true, characterData: true });
    return () => mo.disconnect();
  }, [views]);

  return (
    <div className="relative w-full">
      {views && <ViewSwitch view={view} />}
      <div className={cn("w-full", !cards && "overflow-auto")}>
        <table
          ref={inner}
          data-view={cards ? "cards" : undefined}
          className={cn("w-full caption-bottom text-sm", className)}
          {...props}
        />
      </div>
    </div>
  );
});
Table.displayName = "Table";

const TableHeader = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  // The one table look across the app. Light theme: a dark header and
  // alternating row shades (see TableBody). Dark theme: a soft brand tint and
  // plain rows, so nothing light shows there.
  ({ className, ...props }, ref) => (
    <thead
      ref={ref}
      className={cn(
        "bg-band text-band-foreground [&_th]:text-band-foreground [&_tr]:border-b [&_tr]:border-band [&_tr:hover]:!bg-transparent",
        "dark:bg-primary/15 dark:text-foreground dark:[&_th]:text-foreground/80 dark:[&_tr]:border-primary/15",
        className,
      )}
      {...props}
    />
  ),
);
TableHeader.displayName = "TableHeader";

const TableBody = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => (
    <tbody
      ref={ref}
      className={cn(
        "[&_tr:last-child]:border-0 [&>tr:nth-child(even)]:bg-muted/70 dark:[&>tr:nth-child(even)]:bg-transparent",
        className,
      )}
      {...props}
    />
  ),
);
TableBody.displayName = "TableBody";

const TableFooter = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => (
    <tfoot ref={ref} className={cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className)} {...props} />
  ),
);
TableFooter.displayName = "TableFooter";

// Clicks on the row's own controls (buttons, menus, switches, links, fields)
// do their own thing and don't open the row.
const INTERACTIVE =
  "button, a, input, select, textarea, label, [role=switch], [role=combobox], [role=menuitem], [role=checkbox], [data-row-ignore]";

const TableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement> & {
    /** Makes the row open its details: click, or Enter/Space when focused. */
    onOpen?: () => void;
  }
>(({ className, onOpen, onClick, onKeyDown, ...props }, ref) => (
  <tr
    ref={ref}
    className={cn(
      "border-b transition-colors data-[state=selected]:bg-muted hover:!bg-accent/50",
      onOpen && "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
      className,
    )}
    {...(onOpen ? { tabIndex: 0 } : {})}
    onClick={(e) => {
      onClick?.(e);
      if (onOpen && !(e.target as HTMLElement).closest(INTERACTIVE)) onOpen();
    }}
    onKeyDown={(e) => {
      onKeyDown?.(e);
      if (onOpen && e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        onOpen();
      }
    }}
    {...props}
  />
));
TableRow.displayName = "TableRow";

const TableHead = React.forwardRef<HTMLTableCellElement, React.ThHTMLAttributes<HTMLTableCellElement>>(
  ({ className, ...props }, ref) => (
    <th
      ref={ref}
      className={cn(
        "h-11 px-4 text-left align-middle text-sm font-semibold text-foreground/80 [&:has([role=checkbox])]:pr-0",
        className,
      )}
      {...props}
    />
  ),
);
TableHead.displayName = "TableHead";

const TableCell = React.forwardRef<HTMLTableCellElement, React.TdHTMLAttributes<HTMLTableCellElement>>(
  ({ className, ...props }, ref) => (
    <td ref={ref} className={cn("p-4 align-middle [&:has([role=checkbox])]:pr-0", className)} {...props} />
  ),
);
TableCell.displayName = "TableCell";

const TableCaption = React.forwardRef<HTMLTableCaptionElement, React.HTMLAttributes<HTMLTableCaptionElement>>(
  ({ className, ...props }, ref) => (
    <caption ref={ref} className={cn("mt-4 text-sm text-muted-foreground", className)} {...props} />
  ),
);
TableCaption.displayName = "TableCaption";

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption };

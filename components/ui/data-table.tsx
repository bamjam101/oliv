"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface DataTableProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

const DataTable = React.forwardRef<HTMLDivElement, DataTableProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative rounded-xl border border-border bg-card shadow-sm overflow-hidden",
          className
        )}
        {...props}
      >
        <div className="overflow-x-auto">
          {children}
        </div>
      </div>
    );
  }
);
DataTable.displayName = "DataTable";

interface DataTableHeaderProps extends React.HTMLAttributes<HTMLTableSectionElement> {
  children: React.ReactNode;
}

const DataTableHeader = React.forwardRef<HTMLTableSectionElement, DataTableHeaderProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <thead
        ref={ref}
        className={cn(
          "bg-muted/50 border-b border-border",
          className
        )}
        {...props}
      >
        {children}
      </thead>
    );
  }
);
DataTableHeader.displayName = "DataTableHeader";

interface DataTableBodyProps extends React.HTMLAttributes<HTMLTableSectionElement> {
  children: React.ReactNode;
}

const DataTableBody = React.forwardRef<HTMLTableSectionElement, DataTableBodyProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <tbody
        ref={ref}
        className={cn("[&_tr:last-child]:border-0", className)}
        {...props}
      >
        {children}
      </tbody>
    );
  }
);
DataTableBody.displayName = "DataTableBody";

interface DataTableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  children: React.ReactNode;
}

const DataTableRow = React.forwardRef<HTMLTableRowElement, DataTableRowProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <tr
        ref={ref}
        className={cn(
          "border-b border-border/50 transition-colors hover:bg-muted/30 group",
          className
        )}
        {...props}
      >
        {children}
      </tr>
    );
  }
);
DataTableRow.displayName = "DataTableRow";

interface DataTableHeadProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  sticky?: boolean;
}

const DataTableHead = React.forwardRef<HTMLTableCellElement, DataTableHeadProps>(
  ({ className, sticky, children, ...props }, ref) => {
    return (
      <th
        ref={ref}
        className={cn(
          "h-12 px-4 text-left align-middle font-medium text-muted-foreground text-sm",
          "[&:has([role=checkbox])]:pr-0",
          sticky && "sticky left-0 z-20 bg-muted/50 after:absolute after:right-0 after:top-0 after:h-full after:w-px after:bg-border",
          className
        )}
        {...props}
      >
        {children}
      </th>
    );
  }
);
DataTableHead.displayName = "DataTableHead";

interface DataTableCellProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
  sticky?: boolean;
}

const DataTableCell = React.forwardRef<HTMLTableCellElement, DataTableCellProps>(
  ({ className, sticky, children, ...props }, ref) => {
    return (
      <td
        ref={ref}
        className={cn(
          "px-4 py-4 align-middle text-sm",
          "[&:has([role=checkbox])]:pr-0",
          sticky && "sticky left-0 z-10 bg-card group-hover:bg-muted/30 after:absolute after:right-0 after:top-0 after:h-full after:w-px after:bg-border/50 transition-colors",
          className
        )}
        {...props}
      >
        {children}
      </td>
    );
  }
);
DataTableCell.displayName = "DataTableCell";

export {
  DataTable,
  DataTableHeader,
  DataTableBody,
  DataTableRow,
  DataTableHead,
  DataTableCell,
};

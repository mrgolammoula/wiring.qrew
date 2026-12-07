import React from "react";
import { EmptyState } from "./Badges";
import { Skeleton } from "./skeleton";
import styles from "./DataTable.module.css";

export interface DataTableColumn<T> {
  key: string;
  header: string;
  sortable?: boolean;
  align?: "left" | "right";
  render: (row: T) => React.ReactNode;
}

export interface DataTableProps<T> {
  columns: readonly DataTableColumn<T>[];
  rows: readonly T[];
  rowKey: (row: T) => string;
  isLoading?: boolean;
  skeletonRows?: number;
  emptyTitle?: string;
  emptyDescription?: string;
  onRowClick?: (row: T) => void;
  sortKey?: string;
  sortDirection?: "asc" | "desc";
  onSort?: (key: string) => void;
  ariaLabel?: string;
}

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  isLoading = false,
  skeletonRows = 4,
  emptyTitle = "No records found",
  emptyDescription = "Records will appear here once created.",
  onRowClick,
  sortKey,
  sortDirection = "asc",
  onSort,
  ariaLabel,
}: DataTableProps<T>) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table} aria-label={ariaLabel}>
        <thead>
          <tr>
            {columns.map((col) => {
              const isSorted = sortKey === col.key;
              const thClass = [styles.th, col.align === "right" ? styles.thRight : ""]
                .filter(Boolean)
                .join(" ");
              return (
                <th
                  key={col.key}
                  className={thClass}
                  aria-sort={
                    isSorted ? (sortDirection === "asc" ? "ascending" : "descending") : undefined
                  }
                >
                  {col.sortable && onSort ? (
                    <button
                      type="button"
                      className={styles.sortButton}
                      onClick={() => onSort(col.key)}
                    >
                      <span>{col.header}</span>
                      {isSorted ? (
                        <span aria-hidden="true">{sortDirection === "asc" ? "↑" : "↓"}</span>
                      ) : null}
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            Array.from({ length: skeletonRows }, (_, rowIndex) => (
              <tr key={`skeleton-${rowIndex}`} className={styles.row} aria-hidden="true">
                {columns.map((col) => (
                  <td key={col.key} className={styles.td}>
                    <Skeleton height="16px" width="80%" />
                  </td>
                ))}
              </tr>
            ))
          ) : rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className={styles.emptyCell}>
                <EmptyState title={emptyTitle} description={emptyDescription} />
              </td>
            </tr>
          ) : (
            rows.map((row) => {
              const rowClass = [styles.row, onRowClick ? styles.rowClickable : ""]
                .filter(Boolean)
                .join(" ");
              return (
                <tr
                  key={rowKey(row)}
                  className={rowClass}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                >
                  {columns.map((col) => {
                    const tdClass = [styles.td, col.align === "right" ? styles.tdRight : ""]
                      .filter(Boolean)
                      .join(" ");
                    return (
                      <td key={col.key} className={tdClass}>
                        {col.render(row)}
                      </td>
                    );
                  })}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

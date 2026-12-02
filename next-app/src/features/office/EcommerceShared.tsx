"use client";

import React from "react";
import { QrewIcon } from "@/components/ui/Icons";
import {
  formatDate,
  formatDateTime,
  productImage,
  productStockStatus,
  reviewMetrics,
  statusClass,
  type EcommerceProduct,
  type EcommerceReview,
  type StockMovement,
} from "./ecommerce-data";

export function StatusPill({ status }: { status: string }) {
  return <span className={`ec-status ec-status-${statusClass(status)}`}>{status}</span>;
}

export function StockStatusBadge({ product }: { product: EcommerceProduct }) {
  const status = productStockStatus(product);
  return <span className={`ec-stock-status ec-stock-status-${statusClass(status)}`}>{status}</span>;
}

export function ProductStatusBadge({ product }: { product: EcommerceProduct }) {
  return (
    <span className={`ec-product-status${product.archived ? " is-archived" : ""}`}>
      {product.archived ? "Archived" : "Active"}
    </span>
  );
}

export function RatingStars({ rating }: { rating: number }) {
  return (
    <span
      className="ec-rating-stars"
      role="img"
      aria-label={`${rating.toFixed(1)} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, index) => {
        const cls =
          rating >= index + 1 ? "is-filled" : rating > index ? "is-half" : "";
        return (
          <span key={index} className={cls} aria-hidden="true">
            ★
          </span>
        );
      })}
    </span>
  );
}

export function ProductRowThumb({ product }: { product: EcommerceProduct }) {
  const imageSrc = productImage(product.image);
  if (imageSrc) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className="ec-product-row-image"
        src={imageSrc}
        alt=""
        loading="lazy"
        decoding="async"
      />
    );
  }
  return (
    <span className="ec-product-row-placeholder" aria-hidden="true">
      <QrewIcon name="camera" size={18} />
    </span>
  );
}

export function ProductRatingCell({
  product,
  reviews,
}: {
  product: EcommerceProduct;
  reviews: EcommerceReview[];
}) {
  const metrics = reviewMetrics(product.id, reviews);
  if (!metrics.count) {
    return metrics.total ? (
      <span className="ec-muted">
        No published rating{" "}
        <span className="ec-product-review-count">
          ({metrics.total} {metrics.total === 1 ? "review" : "reviews"})
        </span>
      </span>
    ) : (
      <span className="ec-muted">No reviews</span>
    );
  }
  return (
    <>
      <span className="ec-product-rating-star" aria-hidden="true">
        <QrewIcon name="star" />
      </span>
      <strong>{metrics.average.toFixed(1)}</strong>
      <span className="ec-product-review-count">
        ({metrics.total} {metrics.total === 1 ? "review" : "reviews"})
      </span>
    </>
  );
}

export function LayoutToggle({
  mode,
  onChange,
}: {
  mode: "grid" | "list";
  onChange: (next: "grid" | "list") => void;
}) {
  return (
    <div className="ec-view-toggle" role="group" aria-label="View layout">
      <button
        type="button"
        className={`ec-view-toggle-button${mode === "grid" ? " active" : ""}`}
        aria-label="Grid view"
        aria-pressed={mode === "grid"}
        title="Grid view"
        onClick={() => onChange("grid")}
      >
        <QrewIcon name="grid" />
      </button>
      <button
        type="button"
        className={`ec-view-toggle-button${mode === "list" ? " active" : ""}`}
        aria-label="List view"
        aria-pressed={mode === "list"}
        title="List view"
        onClick={() => onChange("list")}
      >
        <QrewIcon name="list" />
      </button>
    </div>
  );
}

export function ReviewCard({ review }: { review: EcommerceReview }) {
  return (
    <article className="ec-review-card">
      <div className="ec-review-header">
        <div className="ec-review-author">
          <strong>{review.customer}</strong>
          <div className="ec-review-rating">
            <RatingStars rating={review.rating} />
            <span>{review.rating}.0</span>
          </div>
        </div>
        <div className="ec-review-meta">
          <StatusPill status={review.status} />
          <time dateTime={review.date}>{formatDate(review.date)}</time>
        </div>
      </div>
      <p>{review.comment}</p>
    </article>
  );
}

export function StockHistoryTable({
  entries,
  products,
  onInspectEntry,
}: {
  entries: StockMovement[];
  products: EcommerceProduct[];
  onInspectEntry?: (transactionId: string) => void;
}) {
  if (!entries.length) {
    return (
      <div className="ec-review-empty">
        <strong>No stock movements yet</strong>
        <span>Stock updates will appear here.</span>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th>Transaction</th>
            <th>Product</th>
            <th>SKU</th>
            <th>Type</th>
            <th>Reason</th>
            <th>Change</th>
            <th>Date &amp; Time</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, index) => {
            const product = products.find((item) => item.id === entry.productId);
            return (
              <tr key={entry.id || `${entry.productId}_${entry.date}_${index}`}>
                <td>
                  <strong>{entry.id || "Legacy"}</strong>
                </td>
                <td>{entry.productName || (product ? product.name : "Archived product")}</td>
                <td>{entry.sku || (product ? product.sku : "—")}</td>
                <td>{entry.transactionType || entry.type || "Adjustment"}</td>
                <td>{entry.reason || entry.type || "—"}</td>
                <td className={entry.change >= 0 ? "ec-stock-ok" : "ec-stock-low"}>
                  {entry.change > 0 ? "+" : ""}
                  {entry.change}{" "}
                  <small className="ec-table-secondary">
                    {entry.previousStock} → {entry.updatedStock}
                  </small>
                </td>
                <td>{formatDateTime(entry.date)}</td>
                <td>
                  <button
                    type="button"
                    className="action-icon-btn"
                    title="View transaction details"
                    aria-label={`View transaction ${entry.id || "details"}`}
                    disabled={!entry.id || !onInspectEntry}
                    onClick={() => {
                      if (entry.id && onInspectEntry) onInspectEntry(entry.id);
                    }}
                  >
                    <QrewIcon name="eye" />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

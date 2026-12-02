"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQrewStore } from "@/components/providers/StoreProvider";
import { useUiFeedback } from "@/components/providers/UiFeedbackProvider";
import { BlankTitledPage, EmptyState } from "@/components/ui/Badges";
import { QrewIcon } from "@/components/ui/Icons";
import { getWorkspacePageTitle, routes } from "@/lib/routes";
import {
  formatDate,
  formatDateTime,
  formatMoney,
  formatProductPrice,
  isEcommerceOffice,
  ORDER_STATUSES,
  productAvailable,
  productStockStatus,
  PRODUCTS_PAGE_SIZE,
  reviewMetrics,
  type EcommerceOrder,
  type OrderStatus,
} from "./ecommerce-data";
import { useEcommerceModals } from "./EcommerceModals";
import {
  LayoutToggle,
  ProductRatingCell,
  ProductRowThumb,
  StatusPill,
  StockHistoryTable,
  StockStatusBadge,
} from "./EcommerceShared";
import { useEcommerceStore } from "./useEcommerceStore";

function salesDateKey(date: Date): string {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function shiftSalesDate(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

function buildSalesRangeData(days: number, orders: EcommerceOrder[]) {
  const today = new Date();
  const end = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const start = shiftSalesDate(end, 1 - days);
  const previousStart = shiftSalesDate(start, -days);
  const previousEnd = shiftSalesDate(start, -1);
  const completedOrders = orders.filter(
    (order) => order.status === "Shipped" || order.status === "Delivered"
  );
  const revenueBetween = (from: Date, to: Date) =>
    completedOrders
      .filter((order) => order.date >= salesDateKey(from) && order.date <= salesDateKey(to))
      .reduce((total, order) => total + order.total, 0);

  const granularity = days === 7 ? "daily" : days === 30 ? "weekly" : "monthly";
  const shortDate = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short" });
  const monthDate = new Intl.DateTimeFormat("en-GB", { month: "short", year: "2-digit" });
  const buckets: Array<{ label: string; value: number; tooltip: string }> = [];

  for (let cursor = start; cursor <= end; ) {
    let bucketEnd = cursor;
    if (granularity === "weekly") {
      bucketEnd = shiftSalesDate(cursor, 6);
    } else if (granularity === "monthly") {
      bucketEnd = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0);
    }
    if (bucketEnd > end) bucketEnd = end;

    const startKey = salesDateKey(cursor);
    const endKey = salesDateKey(bucketEnd);
    const value = revenueBetween(cursor, bucketEnd);
    const label =
      granularity === "daily"
        ? shortDate.format(cursor)
        : granularity === "weekly"
          ? `${shortDate.format(cursor)}–${shortDate.format(bucketEnd)}`
          : monthDate.format(cursor);
    const dateLabel =
      startKey === endKey ? formatDate(startKey) : `${formatDate(startKey)} – ${formatDate(endKey)}`;
    buckets.push({ label, value, tooltip: `${dateLabel}: ${formatMoney(value)}` });
    cursor = shiftSalesDate(bucketEnd, 1);
  }

  return {
    granularity,
    startKey: salesDateKey(start),
    endKey: salesDateKey(end),
    total: revenueBetween(start, end),
    previousTotal: revenueBetween(previousStart, previousEnd),
    buckets,
  };
}

function SalesOverviewChart({
  data,
}: {
  data: ReturnType<typeof buildSalesRangeData>;
}) {
  const width = 760;
  const height = 250;
  const left = 66;
  const right = 12;
  const top = 12;
  const bottom = 38;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const maxValue = Math.max(...data.buckets.map((bucket) => bucket.value), 0);
  const rawStep = Math.max(maxValue, 1000) / 4;
  const magnitude = 10 ** Math.floor(Math.log10(rawStep));
  const step = Math.ceil(rawStep / magnitude) * magnitude;
  const axisMax = step * 4;
  const formatAxisValue = (value: number) =>
    `BDT ${new Intl.NumberFormat("en", {
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value)}`;
  const slotWidth = plotWidth / Math.max(data.buckets.length, 1);

  return (
    <div className="ec-sales-chart-wrap">
      <svg
        className="ec-sales-chart"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`${data.granularity} sales revenue from ${formatDate(data.startKey)} to ${formatDate(data.endKey)}`}
      >
        {Array.from({ length: 5 }, (_, index) => {
          const value = (axisMax * (4 - index)) / 4;
          const y = top + (plotHeight * index) / 4;
          return (
            <g key={index}>
              <line x1={left} y1={y} x2={width - right} y2={y} className="ec-sales-gridline" />
              <text x={left - 10} y={y + 4} textAnchor="end" className="ec-sales-y-label">
                {formatAxisValue(value)}
              </text>
            </g>
          );
        })}
        {data.buckets.map((bucket, index) => {
          const barWidth = Math.min(42, slotWidth * 0.56);
          const barHeight = (plotHeight * bucket.value) / axisMax;
          const x = left + index * slotWidth + (slotWidth - barWidth) / 2;
          const y = top + plotHeight - barHeight;
          const hitX = left + index * slotWidth;
          return (
            <g key={`${bucket.label}_${index}`} className="ec-sales-column">
              <title>{bucket.tooltip}</title>
              <rect className="ec-sales-bar" x={x} y={y} width={barWidth} height={barHeight} rx={6} />
              <rect className="ec-sales-hit-area" x={hitX} y={top} width={slotWidth} height={plotHeight} />
              <text
                x={left + (index + 0.5) * slotWidth}
                y={height - 10}
                textAnchor="middle"
                className="ec-sales-x-label"
              >
                {bucket.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function EcommerceDashboardView({
  tenantId,
  officeId,
  officeName,
}: {
  tenantId: string;
  officeId: string;
  officeName: string;
}) {
  const { state } = useEcommerceStore();
  const { openOrderDetails } = useEcommerceModals();
  const [rangeDays, setRangeDays] = useState<7 | 30 | 90>(30);

  const listedProducts = state.products.filter((p) => !p.archived);
  const listedCustomers = state.customers.filter((c) => !c.archived);
  const lowStock = listedProducts.filter((p) => p.stock <= p.minimum);
  const recentOrders = useMemo(
    () => state.orders.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5),
    [state.orders]
  );
  const salesData = useMemo(
    () => buildSalesRangeData(rangeDays, state.orders),
    [rangeDays, state.orders]
  );
  const salesChange =
    salesData.previousTotal > 0
      ? ((salesData.total - salesData.previousTotal) / salesData.previousTotal) * 100
      : null;
  const updates = useMemo(
    () =>
      state.stockHistory
        .slice()
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 4),
    [state.stockHistory]
  );

  return (
    <>
      <header className="page-header ec-page-header">
        <div className="page-title-group">
          <h1 className="page-title">Dashboard</h1>
          <p className="ec-page-description">{officeName} · E-commerce snapshot</p>
        </div>
      </header>

      <section className="ec-summary-grid" aria-label="E-commerce summary">
        <article className="ec-summary-card">
          <span>Total products</span>
          <strong>{listedProducts.length}</strong>
        </article>
        <article className="ec-summary-card">
          <span>Total stock</span>
          <strong>{listedProducts.reduce((sum, product) => sum + product.stock, 0)}</strong>
        </article>
        <article className="ec-summary-card">
          <span>Total customers</span>
          <strong>{listedCustomers.length}</strong>
        </article>
        <article className="ec-summary-card">
          <span>Total orders</span>
          <strong>{state.orders.length}</strong>
        </article>
      </section>

      <div className="ec-dashboard-grid">
        <section className="ec-panel">
          <div className="ec-panel-header ec-sales-header">
            <div>
              <h2>Sales overview</h2>
              <p>Demo revenue from shipped and delivered orders · {salesData.granularity}</p>
            </div>
            <div className="ec-sales-controls">
              <div className="ec-sales-summary">
                <span>Total revenue</span>
                <strong>{formatMoney(salesData.total)}</strong>
                {salesChange === null ? (
                  <span className="ec-sales-trend is-neutral">No previous-period sales</span>
                ) : (
                  <span
                    className={`ec-sales-trend ${salesChange > 0 ? "is-up" : salesChange < 0 ? "is-down" : "is-neutral"}`}
                    aria-label={`Revenue ${salesChange > 0 ? "increased" : salesChange < 0 ? "decreased" : "was unchanged"} by ${Math.abs(salesChange).toFixed(1)}% compared to the previous period`}
                  >
                    <span aria-hidden="true">
                      {salesChange > 0 ? "↑" : salesChange < 0 ? "↓" : "→"}
                    </span>
                    {Math.abs(salesChange).toFixed(1)}% vs previous
                  </span>
                )}
              </div>
              <label className="ec-sales-period">
                <select
                  className="form-select"
                  aria-label="Sales date range"
                  value={rangeDays}
                  onChange={(e) => {
                    const next = Number(e.target.value);
                    if (next === 7 || next === 30 || next === 90) setRangeDays(next);
                  }}
                >
                  <option value={7}>Last 7 Days</option>
                  <option value={30}>Last 30 Days</option>
                  <option value={90}>Last 90 Days</option>
                </select>
              </label>
            </div>
          </div>
          <SalesOverviewChart data={salesData} />
        </section>

        <section className="ec-panel">
          <div className="ec-panel-header">
            <div>
              <h2>Recent Orders</h2>
              <p>Latest customer orders</p>
            </div>
            <Link
              className="btn btn-secondary btn-sm"
              href={routes.office(tenantId, officeId, "orders")}
            >
              View All
            </Link>
          </div>
          <div className="ec-recent-list">
            {recentOrders.map((order) => (
              <button
                key={order.id}
                type="button"
                className="ec-recent-row"
                aria-label={`View details for order ${order.id}, ${order.customer}, placed ${formatDate(order.date)}, ${formatMoney(order.total)}, ${order.status}`}
                onClick={() => openOrderDetails(order.id)}
              >
                <span className="ec-recent-field ec-recent-id">
                  <span className="ec-recent-field-label">Order ID</span>
                  <strong>{order.id}</strong>
                </span>
                <span className="ec-recent-field ec-recent-customer">
                  <span className="ec-recent-field-label">Customer</span>
                  <span>{order.customer}</span>
                </span>
                <time className="ec-recent-field ec-recent-date" dateTime={order.date}>
                  <span className="ec-recent-field-label">Order date</span>
                  <span>{formatDate(order.date)}</span>
                </time>
                <span className="ec-recent-field ec-recent-amount">
                  <span className="ec-recent-field-label">Amount</span>
                  <strong>{formatMoney(order.total)}</strong>
                </span>
                <StatusPill status={order.status} />
              </button>
            ))}
          </div>
        </section>

        <section className="ec-panel">
          <div className="ec-panel-header">
            <div>
              <h2>Low stock products</h2>
              <p>At or below minimum stock level</p>
            </div>
            <Link
              className="btn btn-secondary btn-sm"
              href={routes.office(tenantId, officeId, "inventory")}
            >
              Inventory
            </Link>
          </div>
          <div className="ec-update-list">
            {lowStock.length ? (
              lowStock.map((product) => (
                <div key={product.id} className="ec-update-row">
                  <div className="ec-update-item">
                    <ProductRowThumb product={product} />
                    <div className="ec-update-copy">
                      <strong>{product.name}</strong>
                      <span>Minimum {product.minimum}</span>
                    </div>
                  </div>
                  <span className={product.stock <= 0 ? "ec-stock-out" : "ec-stock-low"}>
                    {product.stock} in stock
                  </span>
                </div>
              ))
            ) : (
              <div className="ec-review-empty">
                <strong>Stock levels are healthy</strong>
                <span>No products are currently low.</span>
              </div>
            )}
          </div>
        </section>

        <section className="ec-panel ec-dashboard-updates">
          <div className="ec-panel-header">
            <div>
              <h2>Recent updates</h2>
              <p>Latest inventory movements</p>
            </div>
            <Link
              className="btn btn-secondary btn-sm"
              href={routes.office(tenantId, officeId, "inventory")}
            >
              View history
            </Link>
          </div>
          <div className="ec-update-list">
            {updates.map((entry, idx) => {
              const product = state.products.find((item) => item.id === entry.productId);
              return (
                <div key={entry.id || `${entry.productId}_${idx}`} className="ec-update-row">
                  <div className="ec-update-item">
                    {product ? (
                      <ProductRowThumb product={product} />
                    ) : (
                      <span className="ec-product-row-placeholder" aria-hidden="true">
                        <QrewIcon name="camera" size={16} />
                      </span>
                    )}
                    <div className="ec-update-copy">
                      <strong>{product ? product.name : "Archived product"}</strong>
                      <span>
                        {entry.type} · {formatDateTime(entry.date)}
                      </span>
                    </div>
                  </div>
                  <span className={entry.change >= 0 ? "ec-stock-ok" : "ec-stock-low"}>
                    {entry.change > 0 ? "+" : ""}
                    {entry.change}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}

function EcommerceOrdersView() {
  const { state, controller } = useEcommerceStore();
  const { store } = useQrewStore();
  const { showToast } = useUiFeedback();
  const { openOrderDetails } = useEcommerceModals();

  return (
    <>
      <header className="page-header ec-page-header">
        <div className="page-title-group">
          <h1 className="page-title">Orders</h1>
          <p className="ec-page-description">
            Review customer orders and update fulfillment status.
          </p>
        </div>
      </header>
      <section className="ec-panel ec-orders-panel">
        <div className="ec-orders-heading">
          <span>Recent orders</span>
          <span>{state.orders.length} orders</span>
        </div>
        <div className="ec-order-list">
          {state.orders.map((order) => (
            <article key={order.id} className="ec-order-card">
              <div className="ec-order-field ec-order-id">
                <span className="ec-field-label">Order</span>
                <strong>{order.id}</strong>
              </div>
              <div className="ec-order-field">
                <span className="ec-field-label">Customer</span>
                <button
                  type="button"
                  className="ec-order-customer"
                  aria-label={`View details for order ${order.id}, customer ${order.customer}`}
                  onClick={() => openOrderDetails(order.id)}
                >
                  {order.customer}
                </button>
              </div>
              <div className="ec-order-field">
                <span className="ec-field-label">Date</span>
                <span>{formatDate(order.date)}</span>
              </div>
              <div className="ec-order-field ec-order-products">
                <span className="ec-field-label">Product &amp; qty</span>
                <span>
                  {order.items.map((item, idx) => (
                    <React.Fragment key={`${item.product}_${idx}`}>
                      {idx > 0 ? <br /> : null}
                      {item.product} × {item.quantity}
                    </React.Fragment>
                  ))}
                </span>
              </div>
              <div className="ec-order-field">
                <span className="ec-field-label">Total</span>
                <strong>{formatMoney(order.total)}</strong>
              </div>
              <div className="ec-order-field">
                <span className="ec-field-label">Payment</span>
                <StatusPill status={order.paymentStatus} />
              </div>
              <div className="ec-order-field ec-order-status">
                <span className="ec-field-label">Status</span>
                <select
                  className="ec-status-select"
                  aria-label={`Update status for ${order.id}`}
                  value={order.status}
                  onChange={(e) => {
                    const res = controller.changeOrderStatus(
                      order.id,
                      e.target.value as OrderStatus,
                      store.data.currentUser?.name
                    );
                    showToast(res.message, res.tone);
                  }}
                >
                  {ORDER_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function EcommerceCustomersView() {
  const { state, controller } = useEcommerceStore();
  const { confirmDialog, showToast } = useUiFeedback();
  const { openCustomerDetails, openCustomerForm } = useEcommerceModals();
  const [search, setSearch] = useState("");

  const listedCustomers = useMemo(
    () => state.customers.filter((c) => !c.archived),
    [state.customers]
  );
  const query = search.trim().toLowerCase();
  const filteredCustomers = useMemo(
    () =>
      listedCustomers.filter((customer) =>
        [customer.name, customer.email, customer.phone, customer.address]
          .join(" ")
          .toLowerCase()
          .includes(query)
      ),
    [listedCustomers, query]
  );

  return (
    <>
      <header className="page-header ec-page-header">
        <div className="page-title-group">
          <h1 className="page-title">Customers</h1>
          <p className="ec-page-description">Manage customer contacts and view order history.</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-primary" onClick={() => openCustomerForm()}>
            <QrewIcon name="plus" /> Add customer
          </button>
        </div>
      </header>

      <div className="ec-table-toolbar">
        <label className="form-group">
          <span className="form-label">Search customers</span>
          <input
            className="form-input"
            type="search"
            placeholder="Name, email, phone or address"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <span className="ec-muted">{listedCustomers.length} customers</span>
      </div>

      <div className="table-wrapper">
        <table className="data-table" aria-label="Customers">
          <thead>
            <tr>
              <th>SL</th>
              <th>Customer name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {!listedCustomers.length ? (
              <tr>
                <td colSpan={6}>
                  <EmptyState
                    title="No customers yet"
                    description="Add a customer to get started."
                  />
                </td>
              </tr>
            ) : !filteredCustomers.length ? (
              <tr>
                <td colSpan={6}>
                  <span className="ec-muted">No customers match your search.</span>
                </td>
              </tr>
            ) : (
              filteredCustomers.map((customer, index) => (
                <tr key={customer.id}>
                  <td>{index + 1}</td>
                  <td>
                    <strong>{customer.name}</strong>
                  </td>
                  <td>{customer.email}</td>
                  <td>{customer.address}</td>
                  <td>{customer.phone}</td>
                  <td>
                    <div className="table-actions">
                      <button
                        type="button"
                        className="action-icon-btn"
                        title="View customer details"
                        aria-label={`View details for ${customer.name}`}
                        onClick={() => openCustomerDetails(customer.id)}
                      >
                        <QrewIcon name="eye" />
                      </button>
                      <button
                        type="button"
                        className="action-icon-btn"
                        title="Edit customer"
                        aria-label={`Edit ${customer.name}`}
                        onClick={() => openCustomerForm(customer.id)}
                      >
                        <QrewIcon name="edit" />
                      </button>
                      <button
                        type="button"
                        className="action-icon-btn danger"
                        title="Delete customer"
                        aria-label={`Delete ${customer.name}`}
                        onClick={() => {
                          confirmDialog({
                            title: "Delete customer",
                            message: `Remove ${customer.name} from the customer directory? Existing order history will be preserved.`,
                            confirmText: "Delete customer",
                            confirmClass: "btn-danger",
                            showDoNotAskAgain: false,
                            onConfirm: () => {
                              const res = controller.archiveCustomer(customer.id);
                              showToast(res.message, res.tone);
                            },
                          });
                        }}
                      >
                        <QrewIcon name="trash" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

function EcommerceProductsView() {
  const { state, controller } = useEcommerceStore();
  const { confirmDialog, showToast } = useUiFeedback();
  const { openProductDetails, openProductForm } = useEcommerceModals();

  const [layoutMode, setLayoutMode] = useState<"grid" | "list">("list");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [stockFilter, setStockFilter] = useState("");
  const [sortMode, setSortMode] = useState("name");
  const [page, setPage] = useState(1);
  const [showArchived, setShowArchived] = useState(false);

  const archivedProducts = useMemo(
    () => state.products.filter((p) => p.archived),
    [state.products]
  );
  const listedProducts = useMemo(
    () => state.products.filter((p) => Boolean(p.archived) === showArchived),
    [state.products, showArchived]
  );
  const categories = useMemo(
    () => [...new Set(listedProducts.map((p) => p.category).filter(Boolean))].sort(),
    [listedProducts]
  );

  const filteredSorted = useMemo(() => {
    const q = search.trim().toLowerCase();
    return listedProducts
      .filter((p) => {
        if (q && ![p.name, p.sku, p.category].join(" ").toLowerCase().includes(q)) return false;
        if (categoryFilter && p.category !== categoryFilter) return false;
        if (stockFilter && productStockStatus(p) !== stockFilter) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortMode === "price-asc") return (Number(a.price) || 0) - (Number(b.price) || 0);
        if (sortMode === "price-desc") return (Number(b.price) || 0) - (Number(a.price) || 0);
        if (sortMode === "stock-desc") return productAvailable(b) - productAvailable(a);
        if (sortMode === "rating-desc") {
          const mA = reviewMetrics(a.id, state.reviews);
          const mB = reviewMetrics(b.id, state.reviews);
          return (mB.count ? mB.average : 0) - (mA.count ? mA.average : 0);
        }
        return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
      });
  }, [listedProducts, search, categoryFilter, stockFilter, sortMode, state.reviews]);

  const pageCount = Math.max(1, Math.ceil(filteredSorted.length / PRODUCTS_PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const start = (safePage - 1) * PRODUCTS_PAGE_SIZE;
  const visibleProducts = filteredSorted.slice(start, start + PRODUCTS_PAGE_SIZE);

  const selectProductList = (archived: boolean) => {
    setShowArchived(archived);
    setSearch("");
    setCategoryFilter("");
    setStockFilter("");
    setSortMode("name");
    setPage(1);
  };

  const renderActions = (product: (typeof listedProducts)[number]) => (
    <div className="table-actions ec-product-actions">
      {showArchived ? (
        <>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              const result = controller.restoreProduct(product.id);
              showToast(result.message, result.tone);
            }}
          >
            Restore
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => {
              confirmDialog({
                title: "Permanently delete product",
                message: `Permanently delete ${product.name}? This cannot be undone. Existing orders and stock history will be preserved.`,
                confirmText: "Delete permanently",
                confirmClass: "btn-danger",
                showDoNotAskAgain: false,
                onConfirm: () => {
                  const result = controller.deleteArchivedProduct(product.id);
                  showToast(result.message, result.tone);
                },
              });
            }}
          >
            Delete
          </button>
        </>
      ) : (
        <>
          <button
            type="button"
            className="action-icon-btn"
            title="View product"
            aria-label={`View product ${product.name}`}
            onClick={() => openProductDetails(product.id)}
          >
            <QrewIcon name="eye" />
          </button>
          <button
            type="button"
            className="action-icon-btn"
            title="Edit product"
            aria-label={`Edit product ${product.name}`}
            onClick={() => openProductForm(product.id)}
          >
            <QrewIcon name="edit" size={16} />
          </button>
          <details className="ec-product-more-actions">
            <summary
              className="action-icon-btn"
              aria-label={`More actions for ${product.name}`}
              title="More actions"
            >
              <QrewIcon name="moreVertical" />
            </summary>
            <div className="ec-product-more-menu">
              <button
                type="button"
                onClick={() => {
                  confirmDialog({
                    title: "Archive product",
                    message: `Archive ${product.name} from Products and Inventory? Existing orders and stock history will be preserved.`,
                    confirmText: "Archive product",
                    confirmClass: "btn-primary",
                    showDoNotAskAgain: false,
                    onConfirm: () => {
                      const result = controller.archiveProduct(product.id);
                      showToast(result.message, result.tone);
                    },
                  });
                }}
              >
                Archive
              </button>
            </div>
          </details>
        </>
      )}
    </div>
  );

  const emptyTitle = showArchived ? "No archived products" : "No products yet";
  const emptyDescription = showArchived
    ? "Products you archive or delete will appear here."
    : "Add a product to get started.";

  return (
    <>
      <header className="page-header ec-page-header">
        <div className="page-title-group">
          <h1 className="page-title">Products</h1>
          {showArchived ? (
            <p className="ec-page-description">Restore products that have been archived.</p>
          ) : null}
        </div>
        <div className="page-actions">
          <button
            type="button"
            className={`btn ${showArchived ? "btn-primary" : "btn-secondary"}`}
            aria-pressed={showArchived}
            onClick={() => selectProductList(!showArchived)}
          >
            <QrewIcon name="archive" /> Archived ({archivedProducts.length})
          </button>
          <button
            type="button"
            className={`btn ${showArchived ? "btn-secondary" : "btn-primary"}`}
            onClick={() => {
              selectProductList(false);
              openProductForm();
            }}
          >
            <QrewIcon name="plus" /> Add product
          </button>
        </div>
      </header>

      <div className="ec-table-toolbar ec-products-toolbar">
        <label className="form-group">
          <span className="form-label">Search</span>
          <input
            className="form-input"
            type="search"
            placeholder="Name, SKU or category"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </label>
        <label className="form-group">
          <span className="form-label">Category</span>
          <select
            className="form-input"
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>
        <label className="form-group">
          <span className="form-label">Stock status</span>
          <select
            className="form-input"
            value={stockFilter}
            onChange={(e) => {
              setStockFilter(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All stock</option>
            <option value="In Stock">In Stock</option>
            <option value="Low Stock">Low Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
        </label>
        <label className="form-group">
          <span className="form-label">Sort by</span>
          <select
            className="form-input"
            value={sortMode}
            onChange={(e) => {
              setSortMode(e.target.value);
              setPage(1);
            }}
          >
            <option value="name">Name</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="stock-desc">Available stock</option>
            <option value="rating-desc">Rating</option>
          </select>
        </label>
        <div className="ec-toolbar-view">
          <LayoutToggle mode={layoutMode} onChange={setLayoutMode} />
        </div>
      </div>

      {layoutMode === "list" ? (
        <div className="table-wrapper ec-layout-panel">
          <table className="data-table ec-products-table" aria-label="Products">
            <thead>
              <tr>
                <th>SL</th>
                <th>Product</th>
                <th>SKU</th>
                <th>Price</th>
                <th>Rating</th>
                <th>Stock status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {!listedProducts.length ? (
                <tr>
                  <td colSpan={7}>
                    <EmptyState title={emptyTitle} description={emptyDescription} />
                  </td>
                </tr>
              ) : (
                visibleProducts.map((product, index) => (
                  <tr key={product.id}>
                    <td>{start + index + 1}</td>
                    <td>
                      <div className="ec-product-cell">
                        <ProductRowThumb product={product} />
                        <div className="ec-product-row-info">
                          <button
                            type="button"
                            className="ec-product-name-button"
                            title="View product details"
                            aria-label={`View details for ${product.name}`}
                            onClick={() => openProductDetails(product.id)}
                          >
                            {product.name}
                          </button>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="ec-product-sku">{product.sku}</span>
                    </td>
                    <td className="ec-product-price">{formatProductPrice(product.price)}</td>
                    <td>
                      <div className="ec-table-rating">
                        <ProductRatingCell product={product} reviews={state.reviews} />
                      </div>
                    </td>
                    <td>
                      <StockStatusBadge product={product} />
                    </td>
                    <td>{renderActions(product)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      ) : (
        <section className="ec-product-grid ec-layout-panel" aria-label="Products grid">
          {!listedProducts.length ? (
            <EmptyState title={emptyTitle} description={emptyDescription} />
          ) : (
            visibleProducts.map((product) => (
              <article key={product.id} className="ec-product-card">
                <div className="ec-product-card-media">
                  <div className="ec-product-card-badge">
                    <StockStatusBadge product={product} />
                  </div>
                  <button
                    type="button"
                    className="ec-product-card-image-btn"
                    title="View product details"
                    aria-label={`View details for ${product.name}`}
                    onClick={() => openProductDetails(product.id)}
                  >
                    <ProductRowThumb product={product} />
                  </button>
                </div>
                <div className="ec-product-card-content">
                  <div className="ec-product-card-meta">
                    <span>{product.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="ec-product-card-sku">{product.sku}</span>
                  </div>
                  <button
                    type="button"
                    className="ec-product-name-button ec-product-card-title"
                    title="View product details"
                    aria-label={`View details for ${product.name}`}
                    onClick={() => openProductDetails(product.id)}
                  >
                    {product.name}
                  </button>
                  <div className="ec-product-card-price-row">
                    <strong className="ec-product-card-price">
                      {formatProductPrice(product.price)}
                    </strong>
                    <span className="ec-product-card-stock-meta">
                      {productAvailable(product)} available
                    </span>
                  </div>
                  <div className="ec-product-card-bottom">
                    <div className="ec-product-card-rating-line">
                      <ProductRatingCell product={product} reviews={state.reviews} />
                    </div>
                    {renderActions(product)}
                  </div>
                </div>
              </article>
            ))
          )}
        </section>
      )}

      {listedProducts.length > 0 && filteredSorted.length === 0 ? (
        <p className="ec-layout-empty ec-muted">No products match these filters.</p>
      ) : null}

      {filteredSorted.length > PRODUCTS_PAGE_SIZE ? (
        <nav className="ec-product-pagination" aria-label="Product pages">
          <span className="ec-muted">
            Showing {start + 1}–{Math.min(start + PRODUCTS_PAGE_SIZE, filteredSorted.length)} of{" "}
            {filteredSorted.length}
          </span>
          <div>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={safePage >= pageCount}
              onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
            >
              Next
            </button>
          </div>
        </nav>
      ) : null}
    </>
  );
}

function EcommerceInventoryView() {
  const { state } = useEcommerceStore();
  const { openStockForm, openStockHistory, openStockTransaction } = useEcommerceModals();

  const [tab, setTab] = useState<"stock" | "history">("stock");
  const [layoutMode, setLayoutMode] = useState<"grid" | "list">("list");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [sortMode, setSortMode] = useState("name");

  const [historySearch, setHistorySearch] = useState("");
  const [historyProduct, setHistoryProduct] = useState("");
  const [historyType, setHistoryType] = useState("");
  const [historyFrom, setHistoryFrom] = useState("");

  const listedProducts = useMemo(
    () => state.products.filter((p) => !p.archived),
    [state.products]
  );
  const totalStock = listedProducts.reduce((sum, p) => sum + p.stock, 0);
  const lowStock = listedProducts.filter(
    (p) => productAvailable(p) > 0 && productAvailable(p) <= p.minimum
  ).length;
  const outOfStock = listedProducts.filter((p) => productAvailable(p) <= 0).length;
  const categories = useMemo(
    () => [...new Set(listedProducts.map((p) => p.category).filter(Boolean))].sort(),
    [listedProducts]
  );

  const lastMovementByProduct = useMemo(() => {
    const map = new Map<string, string>();
    const sorted = state.stockHistory
      .slice()
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    sorted.forEach((entry) => {
      if (!map.has(entry.productId)) map.set(entry.productId, entry.date);
    });
    return map;
  }, [state.stockHistory]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return listedProducts
      .filter((p) => {
        if (q && !`${p.name} ${p.sku} ${p.category}`.toLowerCase().includes(q)) return false;
        if (statusFilter && productStockStatus(p) !== statusFilter) return false;
        if (categoryFilter && p.category !== categoryFilter) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortMode === "stock-desc") return b.stock - a.stock;
        if (sortMode === "available-desc") return productAvailable(b) - productAvailable(a);
        if (sortMode === "status") return productStockStatus(a).localeCompare(productStockStatus(b));
        return a.name.localeCompare(b.name);
      });
  }, [listedProducts, search, statusFilter, categoryFilter, sortMode]);

  const filteredHistory = useMemo(() => {
    const q = historySearch.trim().toLowerCase();
    return state.stockHistory
      .slice()
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .filter((entry) => {
        const hay = [
          entry.id,
          entry.productName,
          entry.sku,
          entry.supplierName,
          entry.referenceNumber,
          entry.reason,
        ]
          .join(" ")
          .toLowerCase();
        if (q && !hay.includes(q)) return false;
        if (historyProduct && entry.productId !== historyProduct) return false;
        const entryType = entry.transactionType || entry.type || "";
        if (historyType && !entryType.includes(historyType)) return false;
        if (historyFrom && entry.date.slice(0, 10) < historyFrom) return false;
        return true;
      });
  }, [state.stockHistory, historySearch, historyProduct, historyType, historyFrom]);

  const renderStockActions = (product: (typeof listedProducts)[number]) => (
    <div className="table-actions ec-inventory-actions">
      <button
        type="button"
        className="action-icon-btn"
        title="Add stock"
        aria-label={`Add stock for ${product.name}`}
        onClick={() => openStockForm(product.id, "add")}
      >
        <QrewIcon name="plus" />
      </button>
      <button
        type="button"
        className="action-icon-btn"
        title="Reduce stock"
        aria-label={`Reduce stock for ${product.name}`}
        disabled={productAvailable(product) <= 0}
        onClick={() => openStockForm(product.id, "reduce")}
      >
        <QrewIcon name="minus" />
      </button>
      <button
        type="button"
        className="action-icon-btn"
        title="View stock history"
        aria-label={`View stock history for ${product.name}`}
        onClick={() => openStockHistory(product.id)}
      >
        <QrewIcon name="audit" />
      </button>
    </div>
  );

  return (
    <>
      <header className="page-header ec-page-header">
        <div className="page-title-group">
          <h1 className="page-title">Inventory</h1>
        </div>
        <div className="page-actions">
          <button
            type="button"
            className="btn btn-secondary"
            disabled={!listedProducts.length}
            onClick={() => {
              if (listedProducts[0]) openStockForm(listedProducts[0].id, "add");
            }}
          >
            <QrewIcon name="plus" /> Add stock
          </button>
        </div>
      </header>

      <section className="ec-summary-grid" aria-label="Inventory overview">
        <article className="ec-summary-card">
          <span>Total products</span>
          <strong>{listedProducts.length}</strong>
        </article>
        <article className="ec-summary-card">
          <span>Total on-hand stock</span>
          <strong>{totalStock}</strong>
        </article>
        <article className="ec-summary-card">
          <span>Low stock items</span>
          <strong>{lowStock}</strong>
        </article>
        <article className="ec-summary-card">
          <span>Out of stock items</span>
          <strong>{outOfStock}</strong>
        </article>
      </section>

      <div className="ec-product-tabs" role="tablist">
        <button
          type="button"
          className={`ec-product-tab${tab === "stock" ? " active" : ""}`}
          role="tab"
          aria-selected={tab === "stock"}
          onClick={() => setTab("stock")}
        >
          Stock
        </button>
        <button
          type="button"
          className={`ec-product-tab${tab === "history" ? " active" : ""}`}
          role="tab"
          aria-selected={tab === "history"}
          onClick={() => setTab("history")}
        >
          Stock history
        </button>
      </div>

      {tab === "stock" ? (
        <section>
          <div className="ec-table-toolbar ec-inventory-toolbar">
            <label className="form-group">
              <span className="form-label">Search inventory</span>
              <input
                className="form-input"
                type="search"
                placeholder="Product name or SKU"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>
            <label className="form-group">
              <span className="form-label">Stock status</span>
              <select
                className="form-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="">All statuses</option>
                <option value="In Stock">In Stock</option>
                <option value="Low Stock">Low Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </label>
            <label className="form-group">
              <span className="form-label">Category</span>
              <select
                className="form-select"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="">All categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>
            <label className="form-group">
              <span className="form-label">Sort</span>
              <select
                className="form-select"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value)}
              >
                <option value="name">Product name</option>
                <option value="stock-desc">On-hand: high to low</option>
                <option value="available-desc">Available: high to low</option>
                <option value="status">Stock status</option>
              </select>
            </label>
          </div>

          <div className="ec-inventory-view-toolbar">
            <LayoutToggle mode={layoutMode} onChange={setLayoutMode} />
          </div>

          {layoutMode === "list" ? (
            <div className="table-wrapper ec-layout-panel">
              <table className="data-table ec-inventory-table" aria-label="Inventory">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>SKU</th>
                    <th>Category</th>
                    <th>On hand</th>
                    <th>Committed</th>
                    <th>Available</th>
                    <th>Unavailable</th>
                    <th>Incoming</th>
                    <th>Stock status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {!listedProducts.length ? (
                    <tr>
                      <td colSpan={10}>
                        <EmptyState
                          title="No inventory items"
                          description="Add products to manage stock."
                        />
                      </td>
                    </tr>
                  ) : !filteredProducts.length ? (
                    <tr>
                      <td colSpan={10}>
                        <span className="ec-muted">No inventory items match these filters.</span>
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map((product) => {
                      const lastDate = lastMovementByProduct.get(product.id);
                      return (
                        <tr key={product.id}>
                          <td>
                            <div className="ec-product-cell">
                              <ProductRowThumb product={product} />
                              <div className="ec-product-row-info">
                                <strong>{product.name}</strong>
                                {lastDate ? (
                                  <small className="ec-table-secondary">
                                    {formatDateTime(lastDate)}
                                  </small>
                                ) : null}
                              </div>
                            </div>
                          </td>
                          <td>{product.sku}</td>
                          <td>{product.category}</td>
                          <td>
                            <strong>{product.stock}</strong>
                          </td>
                          <td>{product.committed || 0}</td>
                          <td>{productAvailable(product)}</td>
                          <td>{product.unavailable || 0}</td>
                          <td>{product.incoming || 0}</td>
                          <td>
                            <StockStatusBadge product={product} />
                          </td>
                          <td>{renderStockActions(product)}</td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <section className="ec-inventory-grid ec-layout-panel" aria-label="Inventory grid">
              {!listedProducts.length ? (
                <EmptyState title="No inventory items" description="Add products to manage stock." />
              ) : !filteredProducts.length ? (
                <p className="ec-layout-empty ec-muted">No inventory items match these filters.</p>
              ) : (
                filteredProducts.map((product) => {
                  const lastDate = lastMovementByProduct.get(product.id);
                  return (
                    <article key={product.id} className="ec-inventory-card">
                      <div className="ec-inventory-card-media">
                        <div className="ec-product-card-badge">
                          <StockStatusBadge product={product} />
                        </div>
                        <ProductRowThumb product={product} />
                      </div>
                      <div className="ec-inventory-card-body">
                        <div className="ec-product-card-meta">
                          <span>{product.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="ec-product-card-sku">{product.sku}</span>
                        </div>
                        <strong className="ec-inventory-card-title">{product.name}</strong>
                        {lastDate ? (
                          <small className="ec-table-secondary">
                            Last movement · {formatDateTime(lastDate)}
                          </small>
                        ) : null}
                      <div className="ec-inventory-card-stats">
                        <div>
                          <span>On hand</span>
                          <strong>{product.stock}</strong>
                        </div>
                        <div>
                          <span>Committed</span>
                          <strong>{product.committed || 0}</strong>
                        </div>
                        <div>
                          <span>Available</span>
                          <strong>{productAvailable(product)}</strong>
                        </div>
                        <div>
                          <span>Unavailable</span>
                          <strong>{product.unavailable || 0}</strong>
                        </div>
                        <div>
                          <span>Incoming</span>
                          <strong>{product.incoming || 0}</strong>
                        </div>
                      </div>
                      {renderStockActions(product)}
                      </div>
                    </article>
                  );
                })
              )}
            </section>
          )}
        </section>
      ) : (
        <section>
          <div className="ec-table-toolbar ec-inventory-toolbar">
            <label className="form-group">
              <span className="form-label">Search history</span>
              <input
                className="form-input"
                type="search"
                placeholder="Product, SKU, supplier or reference"
                value={historySearch}
                onChange={(e) => setHistorySearch(e.target.value)}
              />
            </label>
            <label className="form-group">
              <span className="form-label">Product</span>
              <select
                className="form-select"
                value={historyProduct}
                onChange={(e) => setHistoryProduct(e.target.value)}
              >
                <option value="">All products</option>
                {listedProducts.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="form-group">
              <span className="form-label">Transaction type</span>
              <select
                className="form-select"
                value={historyType}
                onChange={(e) => setHistoryType(e.target.value)}
              >
                <option value="">All types</option>
                <option value="Stock In">Stock In</option>
                <option value="Stock Out">Stock Out</option>
                <option value="Order Fulfillment">Order Fulfillment</option>
                <option value="Stock Reservation Release">Stock Reservation Release</option>
                <option value="Initial stock">Initial stock</option>
              </select>
            </label>
            <label className="form-group">
              <span className="form-label">Date from</span>
              <input
                className="form-input"
                type="date"
                value={historyFrom}
                onChange={(e) => setHistoryFrom(e.target.value)}
              />
            </label>
          </div>
          <StockHistoryTable
            entries={filteredHistory}
            products={state.products}
            onInspectEntry={openStockTransaction}
          />
        </section>
      )}
    </>
  );
}

function EcommerceSuppliersView() {
  const { state, controller } = useEcommerceStore();
  const { confirmDialog, showToast } = useUiFeedback();
  const { openSupplierDetails, openSupplierForm } = useEcommerceModals();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const listedSuppliers = useMemo(
    () => state.suppliers.filter((s) => !s.archived),
    [state.suppliers]
  );
  const activeSuppliers = listedSuppliers.filter((s) => s.status === "Active");
  const inactiveSuppliers = listedSuppliers.filter((s) => s.status !== "Active");
  const suppliedProductIds = new Set(
    state.stockHistory.filter((entry) => entry.supplierId).map((entry) => entry.productId)
  );

  const filteredSuppliers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return listedSuppliers.filter((s) => {
      const hay = [s.name, s.contactPerson, s.email, s.phone, s.address].join(" ").toLowerCase();
      if (q && !hay.includes(q)) return false;
      if (statusFilter && s.status !== statusFilter) return false;
      return true;
    });
  }, [listedSuppliers, search, statusFilter]);

  return (
    <>
      <header className="page-header ec-page-header">
        <div className="page-title-group">
          <h1 className="page-title">Suppliers</h1>
          <p className="ec-page-description">Manage suppliers and stock receipt relationships.</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-primary" onClick={() => openSupplierForm()}>
            <QrewIcon name="plus" /> Add supplier
          </button>
        </div>
      </header>

      <section className="ec-summary-grid" aria-label="Supplier overview">
        <article className="ec-summary-card">
          <span>Total suppliers</span>
          <strong>{listedSuppliers.length}</strong>
        </article>
        <article className="ec-summary-card">
          <span>Active suppliers</span>
          <strong>{activeSuppliers.length}</strong>
        </article>
        <article className="ec-summary-card">
          <span>Inactive suppliers</span>
          <strong>{inactiveSuppliers.length}</strong>
        </article>
        <article className="ec-summary-card">
          <span>Products supplied</span>
          <strong>{suppliedProductIds.size}</strong>
        </article>
      </section>

      <div className="ec-table-toolbar">
        <label className="form-group">
          <span className="form-label">Search suppliers</span>
          <input
            className="form-input"
            type="search"
            placeholder="Name, contact, email or phone"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <label className="form-group">
          <span className="form-label">Status</span>
          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </label>
      </div>

      <div className="table-wrapper">
        <table className="data-table" aria-label="Suppliers">
          <thead>
            <tr>
              <th>Supplier name</th>
              <th>Contact person</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Products supplied</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {!listedSuppliers.length ? (
              <tr>
                <td colSpan={8}>
                  <EmptyState
                    title="No suppliers yet"
                    description="Add a supplier to start linking stock receipts."
                  />
                </td>
              </tr>
            ) : !filteredSuppliers.length ? (
              <tr>
                <td colSpan={8}>
                  <span className="ec-muted">No suppliers match these filters.</span>
                </td>
              </tr>
            ) : (
              filteredSuppliers.map((supplier) => {
                const productCount = new Set(
                  state.stockHistory
                    .filter((entry) => entry.supplierId === supplier.id)
                    .map((entry) => entry.productId)
                ).size;
                return (
                  <tr key={supplier.id}>
                    <td>
                      <strong>{supplier.name}</strong>
                    </td>
                    <td>{supplier.contactPerson || "—"}</td>
                    <td>{supplier.email || "—"}</td>
                    <td>{supplier.phone || "—"}</td>
                    <td>{supplier.address || "—"}</td>
                    <td>{productCount}</td>
                    <td>
                      <StatusPill status={supplier.status} />
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          type="button"
                          className="action-icon-btn"
                          title="View supplier"
                          aria-label={`View ${supplier.name}`}
                          onClick={() => openSupplierDetails(supplier.id)}
                        >
                          <QrewIcon name="eye" />
                        </button>
                        <button
                          type="button"
                          className="action-icon-btn"
                          title="Edit supplier"
                          aria-label={`Edit ${supplier.name}`}
                          onClick={() => openSupplierForm(supplier.id)}
                        >
                          <QrewIcon name="edit" />
                        </button>
                        <button
                          type="button"
                          className="action-icon-btn"
                          title={`${supplier.status === "Active" ? "Deactivate" : "Activate"} supplier`}
                          aria-label={`${supplier.status === "Active" ? "Deactivate" : "Activate"} ${supplier.name}`}
                          onClick={() => {
                            const res = controller.toggleSupplierStatus(supplier.id);
                            showToast(res.message, res.tone);
                          }}
                        >
                          <QrewIcon name={supplier.status === "Active" ? "minus" : "plus"} />
                        </button>
                        <button
                          type="button"
                          className="action-icon-btn danger"
                          title="Delete supplier"
                          aria-label={`Delete ${supplier.name}`}
                          onClick={() => {
                            const hasReceipts = state.stockHistory.some(
                              (entry) => entry.supplierId === supplier.id
                            );
                            if (hasReceipts) {
                              confirmDialog({
                                title: "Supplier has purchase history",
                                message: `${supplier.name} cannot be deleted because stock receipts depend on it. Deactivate the supplier instead.`,
                                confirmText: "Deactivate supplier",
                                confirmClass: "btn-secondary",
                                showDoNotAskAgain: false,
                                onConfirm: () => {
                                  const res = controller.deleteSupplier(supplier.id, true);
                                  showToast(res.message, res.tone);
                                },
                              });
                              return;
                            }
                            confirmDialog({
                              title: "Delete supplier",
                              message: `Permanently remove ${supplier.name}?`,
                              confirmText: "Delete supplier",
                              confirmClass: "btn-danger",
                              showDoNotAskAgain: false,
                              onConfirm: () => {
                                const res = controller.deleteSupplier(supplier.id, false);
                                showToast(res.message, res.tone);
                              },
                            });
                          }}
                        >
                          <QrewIcon name="trash" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export function OfficeWorkspaceView({
  tenantId,
  officeId,
  view,
}: {
  tenantId: string;
  officeId: string;
  view: string;
}) {
  const router = useRouter();
  const { store } = useQrewStore();
  const office = store.getOfficeById(officeId);
  const ecommerce = isEcommerceOffice(officeId);

  useEffect(() => {
    if (
      !ecommerce &&
      (view === "orders" || view === "products" || view === "inventory" || view === "suppliers")
    ) {
      router.replace(routes.office(tenantId, officeId, "dashboard"));
    }
  }, [ecommerce, view, router, tenantId, officeId]);

  if (ecommerce) {
    if (view === "dashboard" || view === "overview") {
      return (
        <EcommerceDashboardView
          tenantId={tenantId}
          officeId={officeId}
          officeName={office?.name || "Chittagong Port Office"}
        />
      );
    }
    if (view === "orders") return <EcommerceOrdersView />;
    if (view === "clients") return <EcommerceCustomersView />;
    if (view === "products") return <EcommerceProductsView />;
    if (view === "inventory") return <EcommerceInventoryView />;
    if (view === "suppliers") return <EcommerceSuppliersView />;
    if (view === "staffs" || view === "staff") {
      return <BlankTitledPage title="Staffs" />;
    }
    return (
      <EcommerceDashboardView
        tenantId={tenantId}
        officeId={officeId}
        officeName={office?.name || "Chittagong Port Office"}
      />
    );
  }

  return <BlankTitledPage title={getWorkspacePageTitle("office", view) || "Dashboard"} />;
}

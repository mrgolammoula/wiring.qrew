"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { QrewIcon } from "@/components/ui/Icons";

export function UiComponentsOverviewView() {
  const router = useRouter();

  return (
    <div className="ui-overview-container" style={{ paddingTop: "32px" }}>
      <div
        className="overview-featured-hero"
        id="featured-table-card"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) return;
          router.push("/ui-components/table");
        }}
      >
        <div className="featured-hero-content">
          <div className="featured-hero-tag">
            <span className="featured-dot" />
            <span>Primary Interactive Component</span>
          </div>
          <h2 className="featured-hero-title">Interactive Data Table</h2>
          <p className="featured-hero-desc">
            High-performance data grid with independent Excel-style column resizing, compound multi-cell click filters,
            in-header search with exact character highlighting, empty record filters, bidirectional sorting, and
            active/archive tabs.
          </p>
          <div className="featured-hero-features">
            <span className="feat-badge">
              <QrewIcon name="check" /> Independent Column Resize
            </span>
            <span className="feat-badge">
              <QrewIcon name="check" /> Compound Multi-Cell Filter
            </span>
            <span className="feat-badge">
              <QrewIcon name="check" /> In-Header Search Highlighting
            </span>
            <span className="feat-badge">
              <QrewIcon name="check" /> Empty Records Filter
            </span>
            <span className="feat-badge">
              <QrewIcon name="check" /> Column Sort by Dropdown
            </span>
            <span className="feat-badge">
              <QrewIcon name="check" /> Active &amp; Archived Tabs
            </span>
          </div>
        </div>
        <div className="featured-hero-action">
          <Link href="/ui-components/table" className="btn-launch-primary">
            <span>Open Table Interface</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}

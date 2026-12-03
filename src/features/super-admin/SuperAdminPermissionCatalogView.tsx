"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useUiFeedback } from "@/components/providers/UiFeedbackProvider";
import {
  PERMISSION_CATALOG_DATA,
  type CatalogPermissionItem,
  type PermissionAccessType,
  type PermissionScopeId,
} from "./permission-catalog-data";
import "./permission-catalog.css";

const ACCESS_GROUPS: Array<{
  id: PermissionAccessType;
  label: string;
}> = [
  { id: "read", label: "View" },
  { id: "write", label: "Modify" },
  { id: "danger", label: "Destructive" },
];

const SCOPE_ORDER: PermissionScopeId[] = ["platform", "tenant", "office"];

function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function CatalogSvg({
  name,
  size = 16,
  strokeWidth = 2,
}: {
  name: "platform" | "tenant" | "office" | "read" | "write" | "danger" | "lock" | "check" | "search";
  size?: number;
  strokeWidth?: number;
}) {
  const sw = name === "check" ? 3.5 : strokeWidth;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === "platform" ? (
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      ) : name === "tenant" ? (
        <>
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01" />
        </>
      ) : name === "office" ? (
        <path d="M3 21h18M19 21v-4M19 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v17M9 9h1M14 9h1M9 13h1M14 13h1M9 17h1M14 17h1" />
      ) : name === "read" ? (
        <>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
          <circle cx="12" cy="12" r="3" />
        </>
      ) : name === "write" ? (
        <>
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
        </>
      ) : name === "danger" ? (
        <>
          <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
          <path d="M12 9v4M12 17h.01" />
        </>
      ) : name === "lock" ? (
        <>
          <rect x="4" y="11" width="16" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </>
      ) : name === "search" ? (
        <>
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </>
      ) : (
        <polyline points="20 6 9 17 4 12" />
      )}
    </svg>
  );
}

function getTabPermissions(tabId: PermissionScopeId): CatalogPermissionItem[] {
  return Object.values(PERMISSION_CATALOG_DATA[tabId].categories).flat();
}

export function SuperAdminPermissionCatalogView() {
  const { showToast } = useUiFeedback();
  const [activeTab, setActiveTab] = useState<PermissionScopeId>("platform");
  const [activeFilter, setActiveFilter] = useState<"all" | PermissionAccessType>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(() => new Set());
  const [activeRailCategory, setActiveRailCategory] = useState<string>(() =>
    slugify(Object.keys(PERMISSION_CATALOG_DATA.platform.categories)[0] || "")
  );
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const curTab = PERMISSION_CATALOG_DATA[activeTab];
  const categories = useMemo(() => Object.entries(curTab.categories), [curTab]);

  const visibleCategories = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return categories
      .map(([categoryName, perms]) => {
        const filteredPerms = perms.filter((p) => {
          const matchesType = activeFilter === "all" || p.type === activeFilter;
          const matchesSearch =
            !q ||
            `${p.key} ${p.title} ${p.description} ${p.scope}`.toLowerCase().includes(q);
          return matchesType && matchesSearch;
        });
        return {
          name: categoryName,
          slug: slugify(categoryName),
          allPerms: perms,
          visiblePerms: filteredPerms,
        };
      })
      .filter((c) => c.visiblePerms.length > 0);
  }, [categories, searchQuery, activeFilter]);

  const allVisiblePerms = useMemo(
    () => visibleCategories.flatMap((c) => c.visiblePerms),
    [visibleCategories]
  );

  // Keyboard shortcuts: "/" focuses search, "Escape" blurs or clears search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if (e.key === "/" && !isInput) {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === "Escape" && target === searchInputRef.current) {
        if (searchQuery) {
          setSearchQuery("");
        } else {
          searchInputRef.current?.blur();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchQuery]);

  // IntersectionObserver scroll spy for right-side category rail
  useEffect(() => {
    if (visibleCategories.length === 0) return;
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const catSlug = entry.target.getAttribute("data-cat");
            if (catSlug) setActiveRailCategory(catSlug);
          }
        });
      },
      { rootMargin: "-170px 0px -65% 0px" }
    );

    visibleCategories.forEach((c) => {
      const el = document.getElementById(`cat-${c.slug}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [activeTab, visibleCategories]);

  const effectiveRailCategory = visibleCategories.some((c) => c.slug === activeRailCategory)
    ? activeRailCategory
    : visibleCategories[0]?.slug || "";

  const togglePermission = (key: string) => {
    setSelectedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const setPermissionsBulk = (perms: CatalogPermissionItem[], select: boolean) => {
    setSelectedKeys((prev) => {
      const next = new Set(prev);
      perms.forEach((p) => {
        if (select) next.add(p.key);
        else next.delete(p.key);
      });
      return next;
    });
  };

  const handleToggleAllVisibleInTab = () => {
    const allSelected =
      allVisiblePerms.length > 0 && allVisiblePerms.every((p) => selectedKeys.has(p.key));
    const nextSelect = !allSelected;
    setPermissionsBulk(allVisiblePerms, nextSelect);
    showToast(
      `${nextSelect ? "Selected" : "Deselected"} ${allVisiblePerms.length} permissions in ${curTab.name}`,
      "info"
    );
  };

  const handleClearAll = () => {
    setSelectedKeys(new Set());
    showToast("Selection cleared", "info");
  };

  const handleCopyKeys = async () => {
    try {
      await navigator.clipboard.writeText([...selectedKeys].join("\n"));
      showToast(`Copied ${selectedKeys.size} permission keys`, "success");
    } catch {
      showToast("Copy failed. Check clipboard permissions.", "danger");
    }
  };

  const activeTabAllPerms = useMemo(() => getTabPermissions(activeTab), [activeTab]);
  const activeTabSelectedCount = activeTabAllPerms.filter((p) => selectedKeys.has(p.key)).length;
  const allVisibleSelected =
    allVisiblePerms.length > 0 && allVisiblePerms.every((p) => selectedKeys.has(p.key));
  const isFiltered = Boolean(searchQuery.trim() || activeFilter !== "all");

  const destructiveSelectedCount = useMemo(() => {
    return SCOPE_ORDER.flatMap((id) => getTabPermissions(id)).filter(
      (p) => p.type === "danger" && selectedKeys.has(p.key)
    ).length;
  }, [selectedKeys]);

  return (
    <div className="perm-catalog-app">
      <header className="pc-top">
        <div className="pc-brand">
          <div className="pc-logo" aria-hidden="true">
            Q
          </div>
          <div>
            <h1 className="pc-title">Permission catalog</h1>
            <p className="pc-sub">{curTab.desc}</p>
          </div>
        </div>
      </header>

      <div className="pc-chrome">
        <div className="pc-tabs" role="tablist" aria-label="Permission scope">
          {SCOPE_ORDER.map((tabId) => {
            const tab = PERMISSION_CATALOG_DATA[tabId];
            const perms = getTabPermissions(tabId);
            const selectedCount = perms.filter((p) => selectedKeys.has(p.key)).length;
            const isSelectedTab = activeTab === tabId;

            return (
              <button
                key={tabId}
                type="button"
                className={`pc-tab${isSelectedTab ? " on" : ""}`}
                role="tab"
                aria-selected={isSelectedTab}
                tabIndex={isSelectedTab ? 0 : -1}
                onClick={() => setActiveTab(tabId)}
              >
                <CatalogSvg name={tabId} size={16} />
                <span>{tab.name.replace(" Permissions", "")}</span>
                <span className="pc-tc">{perms.length}</span>
                {selectedCount > 0 ? <span className="pc-ts">{selectedCount} selected</span> : null}
              </button>
            );
          })}
        </div>

        <div className="pc-toolbar">
          <div className="pc-search">
            <CatalogSvg name="search" size={15} />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search name, key or description"
              aria-label="Search permissions"
              autoComplete="off"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <kbd>/</kbd>
          </div>

          <div className="pc-seg" role="group" aria-label="Filter by access type">
            {(
              [
                { id: "all", label: "All" },
                { id: "read", label: "View" },
                { id: "write", label: "Modify" },
                { id: "danger", label: "Destructive" },
              ] as const
            ).map((btn) => {
              const on = activeFilter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  className={on ? "on" : undefined}
                  aria-pressed={on}
                  onClick={() => setActiveFilter(btn.id)}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>

          <div className="pc-tb-end">
            <span className="pc-muted">
              {activeTabSelectedCount} of {activeTabAllPerms.length} selected
            </span>
            <button
              type="button"
              className="pc-btn"
              disabled={allVisiblePerms.length === 0}
              onClick={handleToggleAllVisibleInTab}
            >
              {allVisibleSelected
                ? "Deselect all"
                : isFiltered
                  ? `Select ${allVisiblePerms.length} shown`
                  : `Select all ${allVisiblePerms.length}`}
            </button>
          </div>
        </div>
      </div>

      <div className="pc-layout" role="tabpanel">
        {/* Left: Main Permission Content */}
        <div>
          {visibleCategories.length === 0 ? (
            <div className="pc-empty">
              <p>No permissions match your search or filter.</p>
              <button
                type="button"
                className="pc-link"
                onClick={() => {
                  setSearchQuery("");
                  setActiveFilter("all");
                }}
              >
                Clear search and filter
              </button>
            </div>
          ) : (
            visibleCategories.map((cat) => {
              const selectedInCat = cat.allPerms.filter((p) => selectedKeys.has(p.key)).length;
              const allVisibleCatSelected =
                cat.visiblePerms.length > 0 &&
                cat.visiblePerms.every((p) => selectedKeys.has(p.key));

              return (
                <section
                  key={`${activeTab}-${cat.slug}`}
                  className="pc-cat"
                  id={`cat-${cat.slug}`}
                  data-cat={cat.slug}
                  aria-labelledby={`h-${cat.slug}`}
                >
                  <div className="pc-cat-h">
                    <h2 id={`h-${cat.slug}`}>{cat.name}</h2>
                    <span className={`pc-cat-s${selectedInCat > 0 ? " on" : ""}`}>
                      {selectedInCat} of {cat.allPerms.length} selected
                    </span>
                    <button
                      type="button"
                      className="pc-link"
                      onClick={() => {
                        const nextOn = !allVisibleCatSelected;
                        setPermissionsBulk(cat.visiblePerms, nextOn);
                        showToast(
                          `${nextOn ? "Selected" : "Deselected"} ${cat.visiblePerms.length} in ${cat.name}`,
                          "info"
                        );
                      }}
                    >
                      {allVisibleCatSelected ? "Deselect all" : "Select all"}
                    </button>
                  </div>

                  {ACCESS_GROUPS.map((groupMeta) => {
                    const allInGroup = cat.allPerms.filter((p) => p.type === groupMeta.id);
                    const visibleInGroup = cat.visiblePerms.filter((p) => p.type === groupMeta.id);
                    if (visibleInGroup.length === 0) return null;

                    const selectedInGroup = allInGroup.filter((p) => selectedKeys.has(p.key)).length;
                    const allGroupOn =
                      allInGroup.length > 0 && selectedInGroup === allInGroup.length;
                    const indeterminateGroup =
                      selectedInGroup > 0 && selectedInGroup < allInGroup.length;
                    const allVisibleGroupOn = visibleInGroup.every((p) => selectedKeys.has(p.key));

                    return (
                      <div key={groupMeta.id} className={`pc-group ${groupMeta.id}`}>
                        <div className="pc-g-h">
                          <label
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "10px",
                              cursor: "pointer",
                            }}
                          >
                            <input
                              type="checkbox"
                              className="pc-g-in"
                              aria-label={`Select all ${groupMeta.label.toLowerCase()} permissions in ${cat.name}`}
                              checked={allGroupOn}
                              ref={(el) => {
                                if (el) el.indeterminate = indeterminateGroup;
                              }}
                              onChange={(e) => setPermissionsBulk(visibleInGroup, e.target.checked)}
                            />
                            <span className="pc-box">
                              <CatalogSvg name="check" size={12} />
                              <i />
                            </span>
                            <span className="pc-g-t">
                              <CatalogSvg name={groupMeta.id} size={15} />
                              {groupMeta.label}
                            </span>
                            <span className="pc-g-c">({allInGroup.length})</span>
                          </label>
                          <div className="pc-g-act">
                            <span className={`pc-g-s${selectedInGroup > 0 ? " on" : ""}`}>
                              {selectedInGroup} of {allInGroup.length} selected
                            </span>
                            <button
                              type="button"
                              className={`pc-g-btn${allGroupOn ? " on" : ""}`}
                              onClick={() => {
                                const nextOn = !allVisibleGroupOn;
                                setPermissionsBulk(visibleInGroup, nextOn);
                                showToast(
                                  `${nextOn ? "Selected" : "Deselected"} ${visibleInGroup.length} ${groupMeta.label} permissions`,
                                  "info"
                                );
                              }}
                            >
                              {allGroupOn
                                ? `Deselect all ${groupMeta.label}`
                                : `Select all ${groupMeta.label}`}
                            </button>
                          </div>
                        </div>

                        {visibleInGroup.map((perm) => {
                          const isChecked = selectedKeys.has(perm.key);
                          const isSensitive = /sensitive$/.test(perm.key);

                          return (
                            <label
                              key={perm.key}
                              className={`pc-row${isChecked ? " checked" : ""}`}
                            >
                              <input
                                type="checkbox"
                                className="pc-p-in"
                                checked={isChecked}
                                onChange={() => togglePermission(perm.key)}
                              />
                              <span className="pc-box">
                                <CatalogSvg name="check" size={12} />
                              </span>
                              <span className="pc-main">
                                <span className="pc-t">
                                  {perm.title}
                                  {isSensitive ? (
                                    <span className="pc-flag">
                                      <CatalogSvg name="lock" size={11} />
                                      Sensitive
                                    </span>
                                  ) : null}
                                </span>
                                <span className="pc-d">{perm.description}</span>
                              </span>
                              <span className="pc-meta">
                                <code>{perm.key}</code>
                                <span>{perm.scope}</span>
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    );
                  })}
                </section>
              );
            })
          )}
        </div>

        {/* Right: Category Rail Navigation */}
        <nav className="pc-rail" aria-label="Categories">
          {visibleCategories.map((cat) => {
            const selectedInCat = cat.allPerms.filter((p) => selectedKeys.has(p.key)).length;
            const isRailActive = effectiveRailCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                className={`pc-rail-i${isRailActive ? " on" : ""}`}
                onClick={() => {
                  setActiveRailCategory(cat.slug);
                  const target = document.getElementById(`cat-${cat.slug}`);
                  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                <span>{cat.name}</span>
                <span className={`pc-rc${selectedInCat > 0 ? " on" : ""}`}>
                  {selectedInCat > 0 ? `${selectedInCat}/${cat.allPerms.length}` : cat.allPerms.length}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Floating Bottom Selection Summary Bar */}
      <div
        className={`pc-bar${selectedKeys.size > 0 ? " show" : ""}`}
        role="region"
        aria-label="Selection summary"
      >
        <span>
          <b>{selectedKeys.size}</b>{" "}
          <span>{selectedKeys.size === 1 ? "permission selected" : "permissions selected"}</span>
        </span>
        {destructiveSelectedCount > 0 ? (
          <span className="pc-bar-d">{destructiveSelectedCount} destructive</span>
        ) : null}
        <button type="button" onClick={handleClearAll}>
          Clear
        </button>
        <button type="button" className="pri" onClick={handleCopyKeys}>
          Copy keys
        </button>
      </div>
    </div>
  );
}

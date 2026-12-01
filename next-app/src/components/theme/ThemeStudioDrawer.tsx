"use client";

import React, { useEffect, useRef } from "react";
import { useShellLayout } from "@/components/providers/ShellLayoutProvider";
import { ThemeCustomizer } from "./ThemeCustomizer";

export function ThemeStudioDrawer() {
  const { studioOpen, closeStudio } = useShellLayout();
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (studioOpen && !dialog.open) {
      dialog.showModal();
    } else if (!studioOpen && dialog.open) {
      dialog.close();
    }
  }, [studioOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      closeStudio();
    };
    dialog.addEventListener("close", handleClose);

    // Fallback light-dismiss for browsers without native <dialog closedby="any">
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onPointerDown = (e: PointerEvent) => {
      if ("closedBy" in HTMLDialogElement.prototype) return;
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if ("closedBy" in HTMLDialogElement.prototype) return;
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [closeStudio]);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, unknown>)}
      aria-labelledby="theme-studio-dialog-title"
      className="theme-studio-drawer"
    >
      <div className="tc-drawer-header">
        <div>
          <h1 id="theme-studio-dialog-title" className="tc-drawer-title">
            Qrew Theme Studio
          </h1>
          <p className="tc-drawer-subtitle">
            Live workspace customization, OKLCH seed builder &amp; WCAG token audit
          </p>
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close Theme Studio"
        >
          Close
        </button>
      </div>
      <div className="tc-drawer-body">
        {studioOpen ? <ThemeCustomizer variant="drawer" /> : null}
      </div>
    </dialog>
  );
}

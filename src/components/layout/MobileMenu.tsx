"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

import type { NavigationItem } from "@/types/navigation";

import { ThemeToggle } from "./ThemeToggle";

interface MobileMenuProps {
  readonly items: readonly NavigationItem[];
  readonly isOpen: boolean;
  readonly onClose: () => void;
}

export function MobileMenu({
  items,
  isOpen,
  onClose,
}: MobileMenuProps): React.ReactElement | null {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) {
        return;
      }

      const focusableElements = panelRef.current.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      const firstElement = focusableElements.item(0);
      const lastElement = focusableElements.item(focusableElements.length - 1);

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <aside
      ref={panelRef}
      id="mobile-navigation"
      className="fixed inset-0 z-40 flex flex-col bg-bg px-4 py-4 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-label text-text-muted">Navigation</span>
        <button
          ref={closeButtonRef}
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-border-control text-label text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          onClick={onClose}
          aria-label="Close navigation menu"
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <nav className="mt-8" aria-label="Mobile primary">
        <ul className="flex flex-col gap-2">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                className="flex min-h-11 items-center rounded-md px-3 font-mono text-label text-text transition-colors hover:bg-surface-2 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                href={item.href}
                onClick={onClose}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-auto border-t border-border pt-6">
        <ThemeToggle showLabel />
      </div>
    </aside>
  );
}

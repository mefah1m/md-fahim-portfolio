"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { PRIMARY_NAVIGATION } from "@/constants/navigation";
import type { NavigationItem } from "@/types/navigation";
import { cn } from "@/utils/cn";

import { Container } from "./Container";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

export interface NavbarProps {
  readonly items?: readonly NavigationItem[];
}

function isActiveRoute(pathname: string | null, href: string): boolean {
  if (!pathname) {
    return false;
  }

  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar({
  items = PRIMARY_NAVIGATION,
}: NavbarProps): React.ReactElement {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = (): void => {
    setIsMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  useEffect(() => {
    const handleScroll = (): void => {
      setIsScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-30 border-b border-transparent transition-colors",
          isScrolled && "border-border bg-surface/95 backdrop-blur",
        )}
      >
        <Container className="flex min-h-16 items-center justify-between gap-4">
          <Link
            className="shrink-0 rounded-md font-mono text-label font-semibold text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            href="/"
            aria-label="Fahim, home"
          >
            <span aria-hidden="true">
              <span className="text-accent">&gt;</span>fahim
              <span className="text-accent">_</span>
            </span>
          </Link>

          <nav className="hidden md:block" aria-label="Primary">
            <ul className="flex items-center gap-2">
              {items.map((item) => {
                const isActive = isActiveRoute(pathname, item.href);

                return (
                  <li key={item.href}>
                    <Link
                      className={cn(
                        "inline-flex min-h-11 items-center rounded-md px-3 font-mono text-label text-text transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
                        isActive && "text-accent underline underline-offset-4",
                      )}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <ThemeToggle />
            </div>
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-border-control text-label text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus md:hidden"
              onClick={() => setIsMenuOpen(true)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              aria-label="Open navigation menu"
            >
              <span aria-hidden="true">☰</span>
            </button>
          </div>
        </Container>
      </header>
      <MobileMenu
        items={items}
        isOpen={isMenuOpen}
        onClose={closeMenu}
      />
    </>
  );
}

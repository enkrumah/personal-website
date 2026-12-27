"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type RefObject } from "react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import {
  contactEmail,
  getNavItems,
  site,
  type NavItem,
} from "@/content/site";
import { cn } from "@/lib/cn";

const navItems = getNavItems();

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavLinks({
  pathname,
  onNavigate,
  firstLinkRef,
  mobile = false,
}: {
  pathname: string;
  onNavigate?: () => void;
  firstLinkRef?: RefObject<HTMLAnchorElement | null>;
  mobile?: boolean;
}) {
  return (
    <nav aria-label={mobile ? "Mobile" : "Primary"}>
      <ul className={cn("flex flex-col", mobile ? "gap-1" : "gap-1")}>
        {navItems.map((item, index) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                ref={index === 0 ? firstLinkRef : undefined}
                aria-current={active ? "page" : undefined}
                onClick={onNavigate}
                className={itemClass(item, active, mobile)}
              >
                <span
                  className={cn(
                    "tabular-nums",
                    active ? "text-accent" : "text-subtle",
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function itemClass(item: NavItem, active: boolean, mobile: boolean) {
  return cn(
    "flex items-baseline gap-3 transition-colors",
    mobile ? "py-3 font-serif text-3xl" : "py-1.5 text-[0.95rem]",
    item.variant === "contact" && !mobile && "mt-3 text-accent",
    active ? "font-medium text-foreground" : "text-muted hover:text-foreground",
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const header = headerRef.current;
      if (!header) return;

      const focusable = [
        ...header.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ].filter((element) => !element.hasAttribute("disabled"));

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    firstLinkRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-50 border-b border-line bg-background lg:hidden"
      >
        <div className="flex h-16 items-center justify-between px-5">
          <Link href="/" className="font-serif text-lg tracking-tight">
            {site.name}
          </Link>
          <div className="flex items-center">
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center text-foreground"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpenPath(open ? null : pathname)}
            >
              {open ? (
                <X className="h-5 w-5" aria-hidden />
              ) : (
                <Menu className="h-5 w-5" aria-hidden />
              )}
            </button>
          </div>
        </div>
        {open ? (
          <div
            id="mobile-navigation"
            className="absolute inset-x-0 top-full z-50 h-[calc(100dvh-4rem)] overflow-y-auto bg-background px-5 py-8"
          >
            <NavLinks
              pathname={pathname}
              mobile
              firstLinkRef={firstLinkRef}
              onNavigate={() => setOpenPath(null)}
            />
            <a
              href={`mailto:${contactEmail}`}
              className="mt-10 block text-sm text-muted"
            >
              {contactEmail}
            </a>
          </div>
        ) : null}
      </header>

      <aside className="sticky top-0 hidden h-dvh flex-col justify-between border-r border-line bg-rail px-7 py-8 lg:flex">
        <div>
          <Link href="/" className="block">
            <span className="relative mb-4 block h-32 w-32 overflow-hidden rounded-full bg-highlight ring-1 ring-line">
              <Image
                src="/images/ebenezer-nkrumah.jpg"
                alt=""
                fill
                preload
                sizes="128px"
                className="object-cover object-[center_18%]"
              />
            </span>
            <span className="block font-serif text-[1.45rem] leading-tight tracking-tight">
              {site.name}
            </span>
          </Link>
          <p className="mt-2 text-sm text-muted">
            {site.role}
            <span aria-hidden> · </span>
            {site.employer}
          </p>
          <p className="mt-1 text-sm text-subtle">{site.location}</p>
          <div className="mt-10">
            <NavLinks pathname={pathname} />
          </div>
        </div>
        <div className="flex items-center justify-between gap-3">
          <a
            href={`mailto:${contactEmail}`}
            className="min-w-0 truncate text-sm text-muted transition-colors hover:text-foreground"
          >
            {contactEmail}
          </a>
          <ThemeToggle />
        </div>
      </aside>
    </>
  );
}

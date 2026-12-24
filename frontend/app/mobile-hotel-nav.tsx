"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { HotelNavLink } from "./hotel-navigation";

export function MobileHotelNav({ links }: { links: HotelNavLink[] }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const pathname = usePathname();
  const menu = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function dismissFromOutside(event: PointerEvent) {
      if (event.target instanceof Node && !menu.current?.contains(event.target)) setOpen(false);
    }

    function dismissFromKeyboard(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      const group = menu.current?.querySelector<HTMLButtonElement>('.hotel-nav-disclosure[aria-expanded="true"]');
      if (group) {
        setExpanded(null);
        group.focus();
        return;
      }
      setOpen(false);
      trigger.current?.focus();
    }

    document.addEventListener("pointerdown", dismissFromOutside);
    document.addEventListener("keydown", dismissFromKeyboard);
    return () => {
      document.removeEventListener("pointerdown", dismissFromOutside);
      document.removeEventListener("keydown", dismissFromKeyboard);
    };
  }, [open]);

  return (
    <div ref={menu} className="ml-auto md:hidden">
      <button
        type="button"
        ref={trigger}
        className="hotel-menu-trigger"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="hotel-mobile-menu"
        onClick={() => {
          setExpanded(null);
          setOpen(!open);
        }}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>
      <div className="hotel-mobile-panel" id="hotel-mobile-menu" data-open={open} inert={!open}>
        <div className="min-h-0 overflow-hidden">
          <nav aria-label="Main navigation" className="hotel-shell hotel-mobile-links">
            {links.map(({ href, label, current, submenu }, index) => {
              const groupId = "hotel-mobile-group-" + index;
              const isExpanded = expanded === href;
              return (
                <div key={href}>
                  {submenu ? (
                    <>
                      <button
                        type="button"
                        className="hotel-nav-disclosure"
                        aria-expanded={isExpanded}
                        aria-controls={groupId}
                        data-current={current || undefined}
                        onClick={() => setExpanded(isExpanded ? null : href)}
                      >
                        {label} <span className="hotel-nav-chevron" aria-hidden="true" />
                      </button>
                      <div id={groupId} className="hotel-mobile-submenu" hidden={!isExpanded}>
                        <ul>
                          {submenu.items.map((item) => (
                            <li key={item.href}>
                              <Link href={item.href} prefetch={false}
                                aria-current={item.href === pathname ? "page" : undefined} onClick={() => setOpen(false)}>
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link href={href} className="hotel-nav-overview"
                          aria-current={href === pathname ? "page" : undefined} onClick={() => setOpen(false)}>
                          {submenu.overviewLabel} <span aria-hidden="true">&#8594;</span>
                        </Link>
                      </div>
                    </>
                  ) : (
                    <Link href={href} aria-current={current ? "page" : undefined} onClick={() => setOpen(false)}>
                      {label} <span aria-hidden="true">&#8594;</span>
                    </Link>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}

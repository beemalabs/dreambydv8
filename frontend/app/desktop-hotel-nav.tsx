"use client";

import * as Popover from "@radix-ui/react-popover";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { HotelNavLink } from "./hotel-navigation";

export function DesktopHotelNav({ links }: { links: HotelNavLink[] }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="hotel-desktop-nav hidden items-center gap-5 text-sm md:flex lg:gap-9">
      {links.map(({ href, label, current, submenu }) => submenu ? (
        <Popover.Root key={href}>
          <Popover.Trigger type="button" className="hotel-nav-disclosure" data-current={current || undefined}>
            {label} <span className="hotel-nav-chevron" aria-hidden="true" />
          </Popover.Trigger>
          <Popover.Content
            className="hotel-desktop-dropdown"
            aria-label={label}
            align="start"
            sideOffset={8}
            collisionPadding={12}
            onOpenAutoFocus={(event) => {
              if (!(event.currentTarget instanceof HTMLElement)) return;
              const firstLink = event.currentTarget.querySelector("a");
              if (!firstLink) return;
              event.preventDefault();
              firstLink.focus();
            }}
          >
            <ul>
              {submenu.items.map((item) => (
                <li key={item.href}>
                  <Popover.Close asChild>
                    <Link href={item.href} prefetch={false} aria-current={item.href === pathname ? "page" : undefined}>
                      {item.label}
                    </Link>
                  </Popover.Close>
                </li>
              ))}
            </ul>
            <Popover.Close asChild>
              <Link href={href} className="hotel-nav-overview" aria-current={href === pathname ? "page" : undefined}>
                {submenu.overviewLabel} <span aria-hidden="true">&#8594;</span>
              </Link>
            </Popover.Close>
          </Popover.Content>
        </Popover.Root>
      ) : (
        <Link key={href} href={href} aria-current={current ? "page" : undefined}>{label}</Link>
      ))}
    </nav>
  );
}

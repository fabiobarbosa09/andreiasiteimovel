"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/cn";

type NavItem = {
  href: string;
  label: string;
  icon: ReactNode;
};

const navItems: NavItem[] = [
  {
    href: "/dashboard",
    label: "Inicio",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 10.6 12 4l8 6.6V20a1 1 0 0 1-1 1h-4.4v-6.4H9.4V21H5a1 1 0 0 1-1-1v-9.4Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    href: "/imoveis",
    label: "Imoveis",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
        <path
          d="M3.5 20.5h17m-15-3V8.4c0-.4.2-.8.5-1l5.1-3.5a1.8 1.8 0 0 1 2 0l5 3.5c.4.2.6.6.6 1v9.1M9 20.5v-4.8h6v4.8"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    href: "/visitas",
    label: "Visitas",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
        <path
          d="M7 3.5v3m10-3v3M4 9h16M6 6.5h12A1.5 1.5 0 0 1 19.5 8v10A1.5 1.5 0 0 1 18 19.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    href: "/relatorios",
    label: "Relatorio",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
        <path
          d="M5 18.5V10m7 8.5V5.5m7 13V13"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path d="M3.5 20.5h17" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: "/perfil",
    label: "Perfil",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 12.2a4.1 4.1 0 1 0 0-8.2 4.1 4.1 0 0 0 0 8.2Zm-6.8 7.3c0-3.2 3-5.8 6.8-5.8s6.8 2.6 6.8 5.8"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="bottom-nav border-gradient" aria-label="Navegacao principal">
      {navItems.map((item) => {
        const isActive =
          pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));

        return (
          <Link
            key={item.href}
            className={cn("bottom-nav__item", isActive && "is-active")}
            href={item.href}
          >
            {item.icon}
            <span className="bottom-nav__label">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

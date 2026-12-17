"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/biblioteca", label: "Biblioteca" },
  { href: "/citas", label: "Citas" },
] as const;

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-[#cfd8e5]/70 bg-[#fffdf8]/95 backdrop-blur-sm">
      <div className="flex h-16 max-w-6xl items-center gap-8 px-4 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e2694a]"
        >
          <Image
            src="/acapite-icono.svg"
            alt=""
            width={34}
            height={34}
            preload
            className="h-8.5 w-8.5 shrink-0"
          />
          <span className="font-serif text-2xl font-normal tracking-tight text-black">
            Acápite
          </span>
        </Link>

        <nav aria-label="Navegación principal">
          <ul className="flex items-center gap-1 sm:gap-2">
            {navLinks.map(({ href, label }) => {
              const isActive =
                pathname === href || pathname.startsWith(`${href}/`);

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={`rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e2694a] ${
                      isActive
                        ? "bg-[#22344f]/12 font-semibold text-[#22344f]"
                        : "text-[#22344f]/75 hover:bg-[#22344f]/5 hover:text-[#22344f]"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "HOME" },
  { href: "/post", label: "POST" },
  { href: "/search", label: "SEARCH" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="flex justify-center gap-12 mb-16 text-base">
      {links.map(({ href, label }) => {
        const isActive = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={isActive ? "font-bold underline underline-offset-4" : "text-black hover:underline transition-colors"}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

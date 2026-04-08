"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  return (
    <footer className="mt-24 pb-8 pt-8 border-t border-transparent text-[11px] text-black uppercase tracking-widest text-center font-medium">
      Part-Time USA Job Board &copy; 2024 &bull; Minimalist Professional Text Focused
    </footer>
  );
}

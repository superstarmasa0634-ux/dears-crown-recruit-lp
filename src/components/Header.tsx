"use client";

import { useEffect, useState } from "react";
import type { NavigationItem } from "@/data/site";

type HeaderProps = {
  brandName: string;
  homeLabel: string;
  navigation: readonly NavigationItem[];
};

export function Header({ brandName, homeLabel, navigation }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 12);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,color,box-shadow,backdrop-filter] duration-500 ${
        isScrolled
          ? "border-b border-black/[0.06] bg-[#faf7f2]/90 text-[#2d2722] shadow-[0_2px_14px_rgba(40,31,23,0.04)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.55)] sm:text-[#2d2722] sm:[text-shadow:none]"
      }`}
    >
      <div className="mx-auto flex h-[60px] w-full max-w-[960px] items-center justify-between px-5 sm:px-8">
        <a href="#top" aria-label={homeLabel} className="text-[11px] tracking-[0.24em] sm:text-xs">
          {brandName}
        </a>
        <nav aria-label="メインナビゲーション">
          <ul className="flex gap-4 text-[9px] tracking-[0.14em] sm:gap-7 sm:text-[10px]">
            {navigation.map((item) => (
              <li key={item.href}>
                <a className="transition-opacity hover:opacity-55" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

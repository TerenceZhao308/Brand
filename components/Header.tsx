"use client";

import { useEffect, useState } from "react";
import { MotionHeader } from "@/components/Motion";

const navItems = ["Fragrance", "Story", "Collection", "Journal", "Contact"];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <MotionHeader
      initial={{ y: -22, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-[#DDD5CB]/70 bg-[#F6F1EA]/74 shadow-[0_18px_48px_rgba(62,48,31,0.08)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="container-shell flex h-20 items-center justify-between gap-6 md:h-24">
        <a
          href="#top"
          className="font-serif text-2xl font-semibold tracking-[0.28em] text-[#1D1D1B]"
        >
          LUMIÈRE
        </a>

        <nav className="hidden items-center gap-9 text-[12px] font-medium uppercase tracking-[0.22em] text-[#6F6A63] lg:flex">
          {navItems.map((item) => (
            <a
              href={`#${item.toLowerCase()}`}
              key={item}
              className="transition-colors duration-300 hover:text-[#1D1D1B]"
            >
              {item}
            </a>
          ))}
        </nav>

        <a
          href="#collection"
          className="border border-[#1D1D1B] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1D1D1B] transition-all duration-300 hover:bg-[#1D1D1B] hover:text-[#F6F1EA] md:px-6"
        >
          Shop Now
        </a>
      </div>
    </MotionHeader>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/seminars", label: "セミナー" },
  { href: "/the-person", label: "インタビュー" },
  { href: "/coaches", label: "講師" },
  { href: "/account", label: "マイページ" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-golf-green text-white sticky top-0 z-40">
      <div className="page-container">
        <div className="flex items-center justify-between h-[60px]">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none shrink-0">
            <span className="font-serif text-[13px] tracking-widest3 text-golf-gold-light uppercase">
              Private Golf
            </span>
            <span className="font-serif text-base font-bold tracking-widest text-white leading-none">
              Pro Match
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[11px] tracking-widest text-white/60 hover:text-golf-gold-light transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop right */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/account"
              className="text-[11px] tracking-widest text-white/60 hover:text-white transition-colors"
            >
              ログイン
            </Link>
            <Link href="/seminars" className="btn-gold">
              申し込む
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-white/70 hover:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="メニュー"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-golf-ink border-t border-white/5">
          <div className="page-container py-6 flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[11px] tracking-widest text-white/60 hover:text-golf-gold-light transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-white/10">
              <Link href="/seminars" onClick={() => setMobileOpen(false)}>
                <button className="btn-gold w-full">セミナーに申し込む</button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border-soft bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl">🪽</span>
          <span className="text-xl font-bold tracking-wide text-gradient">
            AION2 SHOP
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-text-dim transition hover:text-cyan"
          >
            หน้าแรก
          </Link>
          <Link
            href="/products"
            className="text-sm font-medium text-text-dim transition hover:text-cyan"
          >
            สินค้าทั้งหมด
          </Link>
          <Link
            href="/agents"
            className="text-sm font-medium text-text-dim transition hover:text-cyan"
          >
            เอเจนต์
          </Link>
          <Link
            href="/products?type=account"
            className="text-sm font-medium text-text-dim transition hover:text-cyan"
          >
            ไอดี
          </Link>
          <Link
            href="/products?type=kinah"
            className="text-sm font-medium text-text-dim transition hover:text-cyan"
          >
            คินา
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button className="rounded-lg border border-border bg-surface2 px-4 py-2 text-sm font-medium text-text transition hover:border-cyan hover:text-cyan">
            เข้าสู่ระบบ
          </button>
          <button className="rounded-lg bg-gradient-to-r from-gold-lo to-gold px-4 py-2 text-sm font-semibold text-[#1a1405] transition hover:from-gold hover:to-gold-hi glow-gold">
            ติดต่อแอดมิน
          </button>
        </div>

        <button
          className="md:hidden text-text-dim"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="border-t border-border-soft bg-surface px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <Link href="/" onClick={() => setOpen(false)} className="text-text-dim">
              หน้าแรก
            </Link>
            <Link href="/products" onClick={() => setOpen(false)} className="text-text-dim">
              สินค้าทั้งหมด
            </Link>
            <Link href="/agents" onClick={() => setOpen(false)} className="text-text-dim">
              เอเจนต์
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

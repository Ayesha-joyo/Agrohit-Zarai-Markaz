"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/app/components/CartContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartItems } = useCart();

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-green-100 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 sm:gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-700 shadow-md sm:h-12 sm:w-12">
            <span className="text-xl sm:text-2xl">🌿</span>
          </div>

          <div>
            <h1 className="text-lg font-extrabold tracking-wide text-green-800 sm:text-xl">
              AGROHIT
            </h1>
            <p className="-mt-1 text-[9px] font-semibold tracking-[0.15em] text-gray-700 sm:text-xs sm:tracking-[0.18em]">
              ZARAI MARKAZ
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-5 md:flex lg:gap-7">
          <Link href="/" className="font-medium text-green-700 hover:text-green-900">
            Home
          </Link>

          <Link href="/#about" className="font-medium text-gray-700 hover:text-green-700">
            About Us
          </Link>

          <Link href="/#categories" className="font-medium text-gray-700 hover:text-green-700">
            Categories
          </Link>

          <Link href="/#contact" className="font-medium text-gray-700 hover:text-green-700">
            Contact Us
          </Link>

          <Link
            href="/cart"
            className="flex items-center gap-2 rounded-xl bg-green-700 px-4 py-2 font-bold text-white transition hover:bg-green-800"
          >
            🛒 Cart
            <span className="rounded-full bg-white px-2 py-0.5 text-sm text-green-800">
              {cartCount}
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/cart"
            className="rounded-lg bg-green-700 px-3 py-2 text-sm font-bold text-white"
          >
            🛒 {cartCount}
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-green-200 p-2 text-green-700 hover:bg-green-50"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <span className="text-xl">✕</span>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-6 w-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="space-y-1 border-t border-green-100 bg-white px-4 py-3 md:hidden">
          <Link href="/" onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2 text-gray-700 hover:bg-green-50">
            Home
          </Link>
          <Link href="/#about" onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2 text-gray-700 hover:bg-green-50">
            About Us
          </Link>
          <Link href="/#categories" onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2 text-gray-700 hover:bg-green-50">
            Categories
          </Link>
          <Link href="/#contact" onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2 text-gray-700 hover:bg-green-50">
            Contact Us
          </Link>
          <Link href="/cart" onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2 font-bold text-green-800 hover:bg-green-50">
            🛒 View Cart ({cartCount})
          </Link>
        </div>
      )}
    </nav>
  );
}
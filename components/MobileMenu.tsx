"use client";

import { useState } from "react";
import Link from "next/link";
import SearchForm from "./SearchForm";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <div className="md:hidden">
      {/* Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="rounded-lg border px-3 py-2 text-xl"
        aria-label="Toggle menu"
      >
        {isOpen ? "✕" : "☰"}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute left-0 top-full z-50 w-full border-b bg-white shadow-lg">
          <div className="flex flex-col p-6">
            <Link
              href="/"
              onClick={closeMenu}
              className="border-b py-3 text-gray-700 hover:text-blue-600"
            >
              Home
            </Link>

            <Link
              href="/category/technology"
              onClick={closeMenu}
              className="border-b py-3 text-gray-700 hover:text-blue-600"
            >
              Technology
            </Link>

            <Link
              href="/category/business"
              onClick={closeMenu}
              className="border-b py-3 text-gray-700 hover:text-blue-600"
            >
              Business
            </Link>

            <Link
              href="/category/sports"
              onClick={closeMenu}
              className="border-b py-3 text-gray-700 hover:text-blue-600"
            >
              Sports
            </Link>

            <Link
              href="/category/health"
              onClick={closeMenu}
              className="py-3 text-gray-700 hover:text-blue-600"
            >
              Health
            </Link>
            <Link
  href="/bookmarks"
  onClick={() => setIsOpen(false)}
  className="py-3 text-gray-700 hover:text-blue-600"
>
  Bookmarks
</Link>
             {/* Search */}
<div className="mt-4">
  <SearchForm />
</div>
            
          </div>
        </div>
      )}
    </div>
  );
}
"use client";

import { useState } from "react";
import Link from "next/link";
import SearchForm from "./SearchForm";
import ThemeToggle from "./ThemeToggle";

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
        className="rounded-lg border border-gray-300 px-3 py-2 text-xl text-gray-900 dark:border-gray-700 dark:text-white"
        aria-label="Toggle menu"
      >
        {isOpen ? "✕" : "☰"}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute left-0 top-full z-50 w-full border-b border-gray-200 bg-white shadow-lg dark:border-gray-800 dark:bg-gray-950">
          <div className="flex flex-col p-6">
            <Link
              href="/"
              onClick={closeMenu}
              className="border-b border-gray-200 py-3 text-gray-700 hover:text-blue-600 dark:border-gray-800 dark:text-gray-300 dark:hover:text-blue-400"
            >
              Home
            </Link>

            <Link
              href="/category/technology"
              onClick={closeMenu}
              className="border-b border-gray-200 py-3 text-gray-700 hover:text-blue-600 dark:border-gray-800 dark:text-gray-300 dark:hover:text-blue-400"
            >
              Technology
            </Link>

            <Link
              href="/category/business"
              onClick={closeMenu}
              className="border-b border-gray-200 py-3 text-gray-700 hover:text-blue-600 dark:border-gray-800 dark:text-gray-300 dark:hover:text-blue-400"
            >
              Business
            </Link>

            <Link
              href="/category/sports"
              onClick={closeMenu}
              className="border-b border-gray-200 py-3 text-gray-700 hover:text-blue-600 dark:border-gray-800 dark:text-gray-300 dark:hover:text-blue-400"
            >
              Sports
            </Link>

            <Link
              href="/category/health"
              onClick={closeMenu}
              className="border-b border-gray-200 py-3 text-gray-700 hover:text-blue-600 dark:border-gray-800 dark:text-gray-300 dark:hover:text-blue-400"
            >
              Health
            </Link>

            <Link
              href="/bookmarks"
              onClick={closeMenu}
              className="py-3 text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
            >
              Bookmarks
            </Link>

            {/* Search */}
            <div className="mt-4">
              <SearchForm />
            </div>

            {/* Theme Toggle */}
            <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-4 dark:border-gray-800">
              <span className="text-gray-700 dark:text-gray-300">
                Theme
              </span>

              <ThemeToggle />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
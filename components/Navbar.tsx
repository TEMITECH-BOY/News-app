import Link from "next/link";
import SearchForm from "./SearchForm";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="relative border-b bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold text-blue-600"
        >
          NewsHub
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 md:flex">
          <Link href="/" className="text-gray-700 hover:text-blue-600">
            Home
          </Link>

          <Link
            href="/category/technology"
            className="text-gray-700 hover:text-blue-600"
          >
            Technology
          </Link>

          <Link
            href="/category/business"
            className="text-gray-700 hover:text-blue-600"
          >
            Business
          </Link>

          <Link
            href="/category/sports"
            className="text-gray-700 hover:text-blue-600"
          >
            Sports
          </Link>

          <Link
            href="/category/health"
            className="text-gray-700 hover:text-blue-600"
          >
            Health
          </Link>
          <Link
  href="/bookmarks"
  className="text-gray-700 hover:text-blue-600"
>
  Bookmarks
</Link>
        </div>

        {/* Search */}
        <div className="hidden md:block">
          <SearchForm />
        </div>
        <ThemeToggle />

        {/* Mobile Menu */}
        <MobileMenu />
      </nav>
    </header>
  );
}
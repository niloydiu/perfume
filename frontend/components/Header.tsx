"use client";

import Link from "next/link";
import { ShoppingBag, Heart, User, Search } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">
              Luxe <span className="text-amber-600">Perfumes</span>
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/shop"
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Shop All
            </Link>
            <Link
              href="/shop?gender=Men"
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Men
            </Link>
            <Link
              href="/shop?gender=Women"
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Women
            </Link>
            <Link
              href="/shop?gender=Unisex"
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Unisex
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button
              aria-label="Search"
              className="p-2 text-gray-700 hover:text-gray-900 transition-colors"
            >
              <Search size={20} />
            </button>
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="p-2 text-gray-700 hover:text-gray-900 transition-colors relative"
            >
              <Heart size={20} />
            </Link>
            <Link
              href="/cart"
              aria-label="Shopping Cart"
              className="p-2 text-gray-700 hover:text-gray-900 transition-colors relative"
            >
              <ShoppingBag size={20} />
              <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                0
              </span>
            </Link>
            <Link
              href="/account"
              aria-label="Account"
              className="p-2 text-gray-700 hover:text-gray-900 transition-colors"
            >
              <User size={20} />
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2"
              aria-label="Menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4 space-y-2">
            <Link
              href="/shop"
              className="block py-2 text-gray-700 hover:text-gray-900"
            >
              Shop All
            </Link>
            <Link
              href="/shop?gender=Men"
              className="block py-2 text-gray-700 hover:text-gray-900"
            >
              Men
            </Link>
            <Link
              href="/shop?gender=Women"
              className="block py-2 text-gray-700 hover:text-gray-900"
            >
              Women
            </Link>
            <Link
              href="/shop?gender=Unisex"
              className="block py-2 text-gray-700 hover:text-gray-900"
            >
              Unisex
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}

import Link from "next/link";
import { Sparkles, Package, Shield, Truck } from "lucide-react";

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-amber-50 to-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-gray-900 mb-6">
              Discover Your
              <span className="block text-amber-600">Signature Scent</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8">
              Explore authentic designer perfumes and premium decants from the
              world's most prestigious fragrance houses.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="px-8 py-4 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors font-medium"
              >
                Shop Now
              </Link>
              <Link
                href="/shop?featured=true"
                className="px-8 py-4 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition-colors font-medium"
              >
                View Featured
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                <Shield className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                100% Authentic
              </h3>
              <p className="text-gray-600 text-sm">
                All perfumes sourced directly from authorized distributors
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                <Package className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Multiple Sizes
              </h3>
              <p className="text-gray-600 text-sm">
                Choose from 3ml to full bottles to match your needs
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                <Truck className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Fast Shipping
              </h3>
              <p className="text-gray-600 text-sm">
                Quick and secure delivery to your doorstep
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                <Sparkles className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Premium Quality
              </h3>
              <p className="text-gray-600 text-sm">
                High-quality atomizers for the perfect spray
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 text-center mb-12">
            Shop by Category
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Link
              href="/shop?gender=Men"
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow aspect-[4/5] bg-gradient-to-br from-slate-800 to-slate-600"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <h3 className="text-3xl font-serif font-bold mb-2">Men</h3>
                  <p className="text-lg opacity-90">Masculine & Bold</p>
                </div>
              </div>
            </Link>
            <Link
              href="/shop?gender=Women"
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow aspect-[4/5] bg-gradient-to-br from-rose-400 to-pink-300"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <h3 className="text-3xl font-serif font-bold mb-2">Women</h3>
                  <p className="text-lg opacity-90">Elegant & Feminine</p>
                </div>
              </div>
            </Link>
            <Link
              href="/shop?gender=Unisex"
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow aspect-[4/5] bg-gradient-to-br from-amber-500 to-orange-400"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <h3 className="text-3xl font-serif font-bold mb-2">Unisex</h3>
                  <p className="text-lg opacity-90">For Everyone</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
            Join Our Fragrance Community
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Subscribe to get exclusive deals, new arrivals, and fragrance tips
            delivered to your inbox.
          </p>
          <form className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-amber-600 hover:bg-amber-700 rounded-lg font-medium transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

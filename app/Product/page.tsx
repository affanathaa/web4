"use client";

import { Home, Search, Plus } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "./ProductCard";

const DUMMY_PRODUCTS = [
  { id: 1, name: "Smartwatch Pro X", price: "Rp 1.500.000", category: "Gadget", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
  { id: 2, name: "Mechanical Keyboard", price: "Rp 850.000", category: "Accessories", image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500" },
  { id: 3, name: "Wireless Headphones", price: "Rp 2.100.000", category: "Audio", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
  { id: 4, name: "Ergonomic Mouse", price: "Rp 450.000", category: "Accessories", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500" },
];

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar Atas */}
      <nav className="bg-white border-b sticky top-0 z-10 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link 
              href="/Dashboard" 
              className="p-2 hover:bg-gray-100 rounded-full transition text-gray-600"
              title="Back to Home"
            >
              <Home size={24} />
            </Link>
            <h1 className="text-xl font-bold text-gray-800">Products</h1>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search products..." 
                className="pl-10 pr-4 py-2 bg-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 w-64 text-sm"
              />
            </div>
            <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium text-sm">
              <Plus size={18} />
              <span>Add Product</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Konten Utama */}
      <main className="max-w-7xl mx-auto p-4 md:p-8 w-full">
        {/* Kategori Singkat */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 no-scrollbar">
          {["All", "Gadget", "Audio", "Accessories", "Home Office"].map((cat) => (
            <button key={cat} className="px-4 py-1.5 bg-white border rounded-full text-sm hover:border-blue-500 hover:text-blue-600 transition whitespace-nowrap">
              {cat}
            </button>
          ))}
        </div>

        {/* Grid Produk */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {DUMMY_PRODUCTS.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </main>
    </div>
  );
}
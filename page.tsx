// app/page.tsx

"use client";

import { Provider, useDispatch, useSelector } from "react-redux";
import { configureStore, createSlice, PayloadAction } from "@reduxjs/toolkit";
import Link from "next/link";
import { useState } from "react";

// ─── Types ────────────────────────────────────────────────
type CartItem = {
  id: number;
  name: string;
  price: number;
  image: string;
};

type RootState = {
  cart: CartItem[];
};

type AppDispatch = typeof store.dispatch;

// ─── Redux Store ──────────────────────────────────────────
const cartSlice = createSlice({
  name: "cart",
  initialState: [] as CartItem[],
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const exists = state.some((item) => item.id === action.payload.id);
      if (!exists) {
        state.push(action.payload);
      }
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      return state.filter((item) => item.id !== action.payload);
    },
    clearCart: () => [],
  },
});

const { addToCart, removeFromCart } = cartSlice.actions;

const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
  },
});

// ─── Components ───────────────────────────────────────────

function Header() {
  const cart = useSelector((state: RootState) => state.cart);

  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <Link href="/" className="text-2xl font-bold text-blue-700">
          BAYZON
        </Link>

        <nav className="flex gap-8 items-center">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <Link href="/office" className="hover:text-blue-600">Office</Link>
          <Link href="/pantry" className="hover:text-blue-600">Pantry</Link>
          <Link href="#cart" className="relative hover:text-blue-600">
            Cart
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5 min-w-[1.25rem] text-center">
                {cart.length}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold mb-4">Company</h3>
          <p className="text-gray-400 hover:text-gray-200 cursor-pointer">About Us</p>
          <p className="text-gray-400 hover:text-gray-200 cursor-pointer">Contact</p>
        </div>
        <div>
          <h3 className="font-bold mb-4">Policies</h3>
          <p className="text-gray-400 hover:text-gray-200 cursor-pointer">Privacy Policy</p>
          <p className="text-gray-400 hover:text-gray-200 cursor-pointer">Terms & Conditions</p>
        </div>
      </div>
    </footer>
  );
}

function ProductCard({ product }: { product: CartItem }) {
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div className="border rounded-xl overflow-hidden bg-white hover:shadow-xl transition-shadow duration-200">
      <div className="h-48 flex items-center justify-center bg-gray-50 p-4">
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full object-contain"
        />
      </div>
      <div className="p-5">
        <h3 className="font-semibold mb-1 line-clamp-2 min-h-[2.5rem]">
          {product.name}
        </h3>
        <p className="text-blue-700 font-bold text-lg mb-4">
          ₹{product.price.toLocaleString("en-IN")}
        </p>
        <button
          onClick={() => dispatch(addToCart(product))}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium transition-colors"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

function CartSection() {
  const cart = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch<AppDispatch>();

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <section id="cart" className="py-16 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-8 text-center md:text-left">Your Cart</h2>

        {cart.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm">
            <p className="text-xl text-gray-600 mb-6">Your cart is empty</p>
            <Link
              href="/"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between bg-white p-5 rounded-xl shadow-sm border"
              >
                <div className="flex items-center gap-5 mb-4 sm:mb-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-contain"
                  />
                  <div>
                    <h4 className="font-medium">{item.name}</h4>
                    <p className="text-blue-700 font-bold">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="text-red-600 hover:text-red-800 font-medium sm:self-start"
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="mt-10 bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex justify-between items-center text-xl font-bold mb-6">
                <span>Total Amount</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>
              <button className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl text-lg font-semibold transition-colors">
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-24 text-center">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-5">
          Office Supplies Marketplace
        </h1>
        <p className="text-xl md:text-2xl opacity-90 mb-8">
          Bulk Deals • Corporate Pricing • Fast Delivery
        </p>
      </div>
    </section>
  );
}

// ─── Main Page ────────────────────────────────────────────
const SAMPLE_PRODUCTS: CartItem[] = [
  { id: 1, name: "Cello Pen Pack (10 pcs)", price: 120, image: "https://via.placeholder.com/400x400/3b82f6/ffffff?text=Pen+Pack" },
  { id: 2, name: "Classmate Notebook A4 (200 pages)", price: 85, image: "https://via.placeholder.com/400x400/f97316/ffffff?text=Notebook" },
  { id: 3, name: "Kangaro HD-10 Stapler", price: 280, image: "https://via.placeholder.com/400x400/10b981/ffffff?text=Stapler" },
  { id: 4, name: "Luxor CD-100 Marker Pack (5 pcs)", price: 320, image: "https://via.placeholder.com/400x400/ef4444/ffffff?text=Markers" },
  { id: 5, name: "A4 Paper Ream (500 sheets)", price: 240, image: "https://via.placeholder.com/400x400/8b5cf6/ffffff?text=Paper" },
  { id: 6, name: "Post-it Notes 3x3 (100 sheets)", price: 180, image: "https://via.placeholder.com/400x400/f59e0b/ffffff?text=Post-it" },
];

export default function HomePage() {
  return (
    <Provider store={store}>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-grow">
          <Hero />

          <section className="max-w-7xl mx-auto px-6 py-16">
            <h2 className="text-3xl font-bold mb-10 text-center">
              Featured Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
              {SAMPLE_PRODUCTS.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>

          <CartSection />
        </main>
        <Footer />
      </div>
    </Provider>
  );
}

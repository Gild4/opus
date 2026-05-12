'use client';

import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="container py-12">
      {/* Hero Section */}
      <section className="mb-16">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-12 text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome to DeliveryHub</h1>
          <p className="text-xl mb-8">
            Fast delivery from local stores in South C Five Star Road to South B
          </p>
          <Link href="/stores" className="btn-primary bg-white text-blue-600 hover:bg-gray-100">
            Start Shopping
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {['Grocery', 'Food', 'Pharmacy', 'Electronics', 'Clothing', 'Other'].map((category) => (
            <Link
              key={category}
              href={`/stores?category=${category.toLowerCase()}`}
              className="card text-center hover:shadow-lg transition cursor-pointer"
            >
              <div className="text-4xl mb-2">🛍️</div>
              <h3 className="font-bold">{category}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8">Why Choose DeliveryHub?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
            <p className="text-gray-600">Quick delivery from your favorite local stores</p>
          </div>
          <div className="card">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-bold mb-2">Best Prices</h3>
            <p className="text-gray-600">Competitive prices from multiple local vendors</p>
          </div>
          <div className="card">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-bold mb-2">Secure Payment</h3>
            <p className="text-gray-600">Safe transactions with Stripe and M-Pesa</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
        <p className="text-xl text-gray-600 mb-8">Join thousands of happy customers</p>
        <div className="flex gap-4 justify-center">
          <Link href="/auth/register" className="btn-primary">
            Sign Up
          </Link>
          <Link href="/stores" className="btn-secondary">
            Browse Stores
          </Link>
        </div>
      </section>
    </div>
  );
}

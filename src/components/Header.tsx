'use client';

import Link from 'next/link';
import React from 'react';

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="container flex justify-between items-center py-4">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          DeliveryHub
        </Link>
        <nav className="flex gap-6">
          <Link href="/" className="text-gray-700 hover:text-blue-600">
            Home
          </Link>
          <Link href="/stores" className="text-gray-700 hover:text-blue-600">
            Stores
          </Link>
          <Link href="/orders" className="text-gray-700 hover:text-blue-600">
            Orders
          </Link>
          <Link href="/cart" className="text-gray-700 hover:text-blue-600">
            Cart
          </Link>
          <Link href="/auth/login" className="bg-blue-600 text-white px-4 py-2 rounded">
            Login
          </Link>
        </nav>
      </div>
    </header>
  );
}

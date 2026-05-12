'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { CartItem } from '@types/index';

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setItems(cart);
    calculateTotal(cart);
  };

  const calculateTotal = (cartItems: CartItem[]) => {
    const sum = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    setTotal(sum);
  };

  const updateQuantity = (index: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(index);
      return;
    }

    const updatedItems = [...items];
    updatedItems[index].quantity = quantity;
    setItems(updatedItems);
    localStorage.setItem('cart', JSON.stringify(updatedItems));
    calculateTotal(updatedItems);
  };

  const removeItem = (index: number) => {
    const updatedItems = items.filter((_, i) => i !== index);
    setItems(updatedItems);
    localStorage.setItem('cart', JSON.stringify(updatedItems));
    calculateTotal(updatedItems);
  };

  const clearCart = () => {
    setItems([]);
    localStorage.removeItem('cart');
    setTotal(0);
  };

  if (items.length === 0) {
    return (
      <div className="container py-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Shopping Cart</h1>
          <p className="text-gray-600 mb-8">Your cart is empty</p>
          <Link href="/stores" className="btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="card">
            {items.map((item, index) => (
              <div key={index} className="flex items-center gap-4 pb-4 border-b mb-4">
                <div className="flex-1">
                  <h3 className="font-bold">{item.productId}</h3>
                  <p className="text-gray-600 text-sm">{item.storeName}</p>
                  <p className="font-bold mt-2">KSh {item.price}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(index, item.quantity - 1)}
                    className="border px-2 py-1 rounded"
                  >
                    −
                  </button>
                  <span className="px-4">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(index, item.quantity + 1)}
                    className="border px-2 py-1 rounded"
                  >
                    +
                  </button>
                </div>
                <div className="text-right">
                  <p className="font-bold">KSh {item.price * item.quantity}</p>
                  <button
                    onClick={() => removeItem(index)}
                    className="text-red-600 text-sm mt-1"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card sticky top-4">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-2 mb-4 pb-4 border-b">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>KSh {total}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery:</span>
                <span>KSh 200</span>
              </div>
              <div className="flex justify-between">
                <span>Tax:</span>
                <span>KSh {Math.round(total * 0.16)}</span>
              </div>
            </div>
            <div className="flex justify-between text-xl font-bold mb-6">
              <span>Total:</span>
              <span>KSh {total + 200 + Math.round(total * 0.16)}</span>
            </div>
            <Link href="/checkout" className="btn-primary w-full text-center block mb-2">
              Proceed to Checkout
            </Link>
            <button onClick={clearCart} className="btn-secondary w-full">
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

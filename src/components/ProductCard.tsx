'use client';

import React from 'react';
import { Product } from '@types/index';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="card hover:shadow-lg transition">
      {product.imageUrl && (
        <div className="w-full h-48 bg-gray-200 rounded-lg mb-4 overflow-hidden">
          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
        </div>
      )}
      <h3 className="text-lg font-bold mb-2">{product.name}</h3>
      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
      <div className="flex justify-between items-center mb-4">
        <div>
          {product.discountPrice ? (
            <>
              <p className="text-gray-500 line-through text-sm">KSh {product.price}</p>
              <p className="text-lg font-bold text-green-600">KSh {product.discountPrice}</p>
            </>
          ) : (
            <p className="text-lg font-bold text-green-600">KSh {product.price}</p>
          )}
        </div>
        <p className={`text-sm ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
          {product.stock > 0 ? `Stock: ${product.stock}` : 'Out of Stock'}
        </p>
      </div>
      <button
        onClick={() => onAddToCart(product)}
        disabled={!product.isAvailable || product.stock === 0}
        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Add to Cart
      </button>
    </div>
  );
}

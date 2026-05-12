'use client';

import React from 'react';
import Link from 'next/link';
import { Store } from '@types/index';

interface StoreCardProps {
  store: Store;
}

export default function StoreCard({ store }: StoreCardProps) {
  return (
    <Link href={`/stores/${store._id}`}>
      <div className="card hover:shadow-lg transition cursor-pointer h-full">
        {store.imageUrl && (
          <div className="w-full h-48 bg-gray-200 rounded-lg mb-4 overflow-hidden">
            <img src={store.imageUrl} alt={store.name} className="w-full h-full object-cover" />
          </div>
        )}
        <h3 className="text-lg font-bold mb-2">{store.name}</h3>
        <p className="text-gray-600 text-sm mb-3">{store.description}</p>
        <div className="flex justify-between items-center mb-3">
          <span className="text-yellow-500 font-bold">⭐ {store.rating.toFixed(1)}</span>
          <span className="text-gray-500 text-sm">{store.deliveryTime} min</span>
        </div>
        <p className="text-sm text-gray-500">Min order: KSh {store.minimumOrder}</p>
        <p className="text-xs text-blue-600 font-semibold mt-2">{store.category}</p>
      </div>
    </Link>
  );
}

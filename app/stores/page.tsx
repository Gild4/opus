'use client';

import React, { useEffect, useState } from 'react';
import StoreCard from '@components/StoreCard';
import { Store } from '@types/index';

export default function StoresPage() {
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const res = await fetch('/api/stores');
      if (!res.ok) throw new Error('Failed to fetch stores');
      const data = await res.json();
      setStores(data.data || []);
    } catch (err) {
      setError('Failed to load stores');
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <div className="container py-12">
        <p className="text-center">Loading stores...</p>
      </div>
    );

  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold mb-8">Browse Stores</h1>

      {error && <div className="bg-red-100 text-red-700 p-4 rounded mb-6">{error}</div>}

      {stores.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No stores available yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stores.map((store) => (
            <StoreCard key={store._id} store={store} />
          ))}
        </div>
      )}
    </div>
  );
}

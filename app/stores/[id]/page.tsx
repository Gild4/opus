'use client';

import React, { useEffect, useState } from 'react';
import ProductCard from '@components/ProductCard';
import { Store, Product } from '@types/index';

export default function StoreDetailsPage({ params }: { params: { id: string } }) {
  const [store, setStore] = useState<Store | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStoreDetails();
  }, [params.id]);

  const fetchStoreDetails = async () => {
    try {
      const res = await fetch(`/api/stores/${params.id}`);
      if (!res.ok) throw new Error('Failed to fetch store');
      const data = await res.json();
      setStore(data.data);

      const productsRes = await fetch(`/api/products?storeId=${params.id}`);
      if (productsRes.ok) {
        const productsData = await productsRes.json();
        setProducts(productsData.data || []);
      }
    } catch (err) {
      setError('Failed to load store details');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product: Product) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(
      (item: any) => item.productId === product._id && item.storeId === params.id,
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        productId: product._id,
        storeId: params.id,
        storeName: store?.name,
        quantity: 1,
        price: product.price,
      });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart!');
  };

  if (loading)
    return (
      <div className="container py-12">
        <p className="text-center">Loading...</p>
      </div>
    );

  if (!store)
    return (
      <div className="container py-12">
        <p className="text-center text-red-600">Store not found</p>
      </div>
    );

  return (
    <div className="container py-12">
      <div className="mb-12">
        {store.imageUrl && (
          <img
            src={store.imageUrl}
            alt={store.name}
            className="w-full h-64 object-cover rounded-lg mb-6"
          />
        )}
        <h1 className="text-4xl font-bold mb-4">{store.name}</h1>
        <p className="text-gray-600 mb-4">{store.description}</p>
        <div className="flex gap-8 mb-4">
          <div>
            <span className="text-gray-600">Rating: </span>
            <span className="font-bold">⭐ {store.rating.toFixed(1)}</span>
          </div>
          <div>
            <span className="text-gray-600">Delivery Time: </span>
            <span className="font-bold">{store.deliveryTime} mins</span>
          </div>
          <div>
            <span className="text-gray-600">Min Order: </span>
            <span className="font-bold">KSh {store.minimumOrder}</span>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-6">Products</h2>

      {error && <div className="bg-red-100 text-red-700 p-4 rounded mb-6">{error}</div>}

      {products.length === 0 ? (
        <p className="text-gray-600">No products available</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
}

import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Product from '@models/Product';
import { successResponse, errorResponse } from '@/lib/api';
import { sampleProducts } from '@data/sampleData';

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const storeId = searchParams.get('storeId');

    const query = { isAvailable: true };

    if (storeId) {
      query.storeId = storeId;
    }

    const products = await Product.find(query);

    return NextResponse.json(successResponse(products));
  } catch (error) {
    console.error('Error fetching products:', error);
    const { searchParams } = new URL(req.url);
    const storeId = searchParams.get('storeId');
    const products = sampleProducts.filter(
      (product) => product.isAvailable && (!storeId || product.storeId === storeId),
    );
    return NextResponse.json(successResponse(products));
  }
}

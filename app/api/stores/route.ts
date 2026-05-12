import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Store from '@models/Store';
import { successResponse, errorResponse } from '@/lib/api';
import { sampleStores } from '@data/sampleData';

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');

    const query = { isActive: true };

    if (category) {
      query.category = category;
    }

    const stores = await Store.find(query);

    return NextResponse.json(successResponse(stores));
  } catch (error) {
    console.error('Error fetching stores:', error);
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const stores = sampleStores.filter((store) => store.isActive && (!category || store.category === category));
    return NextResponse.json(successResponse(stores));
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Store from '@models/Store';
import { successResponse, errorResponse } from '@/lib/api';
import { sampleStores } from '@data/sampleData';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    await connectDB();

    const store = await Store.findById(params.id);

    if (!store) {
      return NextResponse.json(errorResponse('Store not found'), { status: 404 });
    }

    return NextResponse.json(successResponse(store));
  } catch (error) {
    console.error('Error fetching store:', error);
    const store = sampleStores.find((store) => store._id === params.id);
    if (!store) {
      return NextResponse.json(errorResponse('Store not found'), { status: 404 });
    }
    return NextResponse.json(successResponse(store));
  }
}

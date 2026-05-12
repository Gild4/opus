import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Order from '@models/Order';
import { verifyToken } from '@/lib/auth';
import { successResponse, errorResponse } from '@/lib/api';
import { getTokenFromRequest } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const token = getTokenFromRequest(req);

    if (!token) {
      return NextResponse.json(errorResponse('Unauthorized'), { status: 401 });
    }

    const decoded = verifyToken(token);

    if (!decoded) {
      return NextResponse.json(errorResponse('Invalid token'), { status: 401 });
    }

    await connectDB();

    const { items, deliveryAddress, paymentMethod } = await req.json();

    if (!items || !deliveryAddress || !paymentMethod) {
      return NextResponse.json(errorResponse('Missing required fields'), { status: 400 });
    }

    const total = items.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0);

    const order = await Order.create({
      userId: decoded.userId,
      items,
      total,
      deliveryAddress,
      paymentMethod,
      status: 'pending',
      estimatedDelivery: new Date(Date.now() + 30 * 60000),
    });

    return NextResponse.json(successResponse(order), { status: 201 });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json(errorResponse('Failed to create order'), { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const token = getTokenFromRequest(req);

    if (!token) {
      return NextResponse.json(errorResponse('Unauthorized'), { status: 401 });
    }

    const decoded = verifyToken(token);

    if (!decoded) {
      return NextResponse.json(errorResponse('Invalid token'), { status: 401 });
    }

    await connectDB();

    const orders = await Order.find({ userId: decoded.userId }).sort({ createdAt: -1 });

    return NextResponse.json(successResponse(orders));
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json(errorResponse('Failed to fetch orders'), { status: 500 });
  }
}

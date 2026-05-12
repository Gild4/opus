import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@models/User';
import { generateToken } from '@/lib/auth';
import { errorResponse, successResponse } from '@/lib/api';

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { email, password, name, phone } = await req.json();

    if (!email || !password || !name || !phone) {
      return NextResponse.json(errorResponse('Missing required fields'), { status: 400 });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return NextResponse.json(errorResponse('User already exists'), { status: 409 });
    }

    const user = await User.create({
      email,
      password,
      name,
      phone,
      role: 'customer',
    });

    const token = generateToken(user._id.toString(), user.email);

    const userResponse = {
      _id: user._id,
      email: user.email,
      name: user.name,
      role: user.role,
    };

    return NextResponse.json(successResponse({ token, user: userResponse }), { status: 201 });
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(errorResponse('Registration failed'), { status: 500 });
  }
}

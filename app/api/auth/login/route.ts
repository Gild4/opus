import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@models/User';
import { generateToken, comparePassword } from '@/lib/auth';
import { errorResponse, successResponse } from '@/lib/api';

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(errorResponse('Missing required fields'), { status: 400 });
    }

    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return NextResponse.json(errorResponse('Invalid credentials'), { status: 401 });
    }

    const isPasswordValid = await comparePassword(password, user.password);

    if (!isPasswordValid) {
      return NextResponse.json(errorResponse('Invalid credentials'), { status: 401 });
    }

    const token = generateToken(user._id.toString(), user.email);

    const userResponse = {
      _id: user._id,
      email: user.email,
      name: user.name,
      role: user.role,
    };

    return NextResponse.json(successResponse({ token, user: userResponse }));
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(errorResponse('Login failed'), { status: 500 });
  }
}

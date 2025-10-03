import { users } from '@/lib/data';
import { apiResponse } from '@/lib/api-response';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-key';
const JWT_EXPIRES_IN = '1d';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return apiResponse(400, 'Email and password are required.');
    }

    const user = users.find(u => u.email === email);
    if (!user) {
      return apiResponse(401, 'Invalid credentials.');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return apiResponse(401, 'Invalid credentials.');
    }
    
    const tokenPayload = {
      userId: user.id,
      role: user.role,
      permissions: user.permissions,
    };

    const token = jwt.sign(tokenPayload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

    cookies().set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24, // 1 day
    });

    return apiResponse(200, 'Login successful.', { token });

  } catch (error) {
    console.error(error);
    return apiResponse(500, 'Internal server error.');
  }
}

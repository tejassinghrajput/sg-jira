import { apiResponse } from '@/lib/api-response';
import { cookies } from 'next/headers';

export async function POST(req: Request) {
  try {
    cookies().set('token', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      expires: new Date(0),
    });
    return apiResponse(200, 'Logout successful.');
  } catch (error) {
    console.error(error);
    return apiResponse(500, 'Internal server error.');
  }
}

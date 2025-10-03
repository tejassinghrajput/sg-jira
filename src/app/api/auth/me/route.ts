import { users } from '@/lib/data';
import { apiResponse } from '@/lib/api-response';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-key';

export async function GET(req: Request) {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) {
        return apiResponse(401, 'Authentication required.');
    }

    let decoded: any;
    try {
        decoded = jwt.verify(token, JWT_SECRET);
    } catch (e) {
        return apiResponse(401, 'Invalid or expired token.');
    }

    const user = users.find(u => u.id === decoded.userId);

    if (!user) {
        return apiResponse(404, 'User not found.');
    }

    // Return user data without the password hash
    const { password, ...userWithoutPassword } = user;

    return apiResponse(200, 'User session retrieved successfully.', userWithoutPassword);

  } catch (error) {
    console.error(error);
    return apiResponse(500, 'Internal server error.');
  }
}

import { users } from '@/lib/data';
import { apiResponse } from '@/lib/api-response';
import { verifyToken, getTokenFromRequest } from '@/lib/jwt';

export async function GET(req: Request) {
  try {
    const token = getTokenFromRequest(req);

    if (!token) {
        return apiResponse(401, 'Authentication required.');
    }

    const payload = verifyToken(token);
    if (!payload) {
        return apiResponse(401, 'Invalid or expired token.');
    }

    const user = users.find(u => u.id === payload.userId);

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

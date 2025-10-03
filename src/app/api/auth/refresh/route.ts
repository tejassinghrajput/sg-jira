import { users } from '@/lib/data';
import { apiResponse } from '@/lib/api-response';
import { generateToken, verifyToken, getTokenFromRequest } from '@/lib/jwt';

export async function POST(req: Request) {
  try {
    const token = getTokenFromRequest(req);

    if (!token) {
      return apiResponse(401, 'No token provided.');
    }

    const payload = verifyToken(token);
    if (!payload) {
      return apiResponse(401, 'Invalid or expired token.');
    }

    const user = users.find(u => u.id === payload.userId);
    if (!user) {
      return apiResponse(404, 'User not found.');
    }

    // Generate new token
    const newToken = generateToken(user);

    return apiResponse(200, 'Token refreshed successfully.', { token: newToken });

  } catch (error) {
    console.error(error);
    return apiResponse(500, 'Internal server error.');
  }
}

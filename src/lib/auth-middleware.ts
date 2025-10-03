import { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { apiResponse } from './api-response';

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-key';

export interface AuthenticatedUser {
  userId: number;
  role: string;
  permissions: string[];
}

export async function authenticateRequest(request: NextRequest): Promise<AuthenticatedUser | null> {
  try {
    // Try to get token from Authorization header first
    const authHeader = request.headers.get('authorization');
    let token: string | undefined;
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    } else {
      // Fallback to cookie
      const cookieStore = await cookies();
      token = cookieStore.get('token')?.value;
    }

    if (!token) {
      return null;
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any;
    return {
      userId: decoded.userId,
      role: decoded.role,
      permissions: decoded.permissions || []
    };
  } catch (error) {
    return null;
  }
}

export function createAuthErrorResponse() {
  return apiResponse(401, 'Authentication required.', null, ['Invalid or missing token']);
}

import { NextRequest } from 'next/server';
import { verifyToken } from './jwt';
import { userOperations } from './db';

export async function getAuthenticatedUser(request: NextRequest) {
  try {
    // Try to get token from Authorization header
    const authHeader = request.headers.get('authorization');
    let token: string | undefined;
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    } else {
      // Fallback to cookie
      const authCookie = request.cookies.get('auth-token')?.value;
      if (authCookie) {
        token = authCookie;
      }
    }

    if (!token) {
      return null;
    }

    const payload = verifyToken(token);
    if (!payload) {
      return null;
    }

    // Get user from database to ensure it still exists and has latest permissions
    const user = userOperations.findById(payload.userId);
    if (!user) {
      return null;
    }

    return {
      userId: user.id,
      role: user.role,
      permissions: user.permissions,
    };

  } catch (error) {
    console.error('Authentication error:', error);
    return null;
  }
}
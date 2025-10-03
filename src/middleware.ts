import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken, getTokenFromRequest } from './lib/jwt';
import { apiResponse } from './lib/api-response';

export function middleware(request: NextRequest) {
  // Skip middleware for public routes
  if (request.nextUrl.pathname.startsWith('/api/auth/login') || 
      request.nextUrl.pathname.startsWith('/api/auth/refresh')) {
    return NextResponse.next();
  }

  // Apply middleware to all /api/* routes
  if (request.nextUrl.pathname.startsWith('/api/')) {
    const token = getTokenFromRequest(request);

    if (!token) {
      return apiResponse(401, 'Authentication required', null, ['Missing authentication token']);
    }

    const payload = verifyToken(token);
    if (!payload) {
      return apiResponse(401, 'Authentication required', null, ['Invalid or expired token']);
    }

    // Add user info to request headers for API routes to use
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-user-id', payload.userId.toString());
    requestHeaders.set('x-user-role', payload.role);
    requestHeaders.set('x-user-permissions', JSON.stringify(payload.permissions));

    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
  }

  return NextResponse.next();
}


export const config = {
  matcher: '/api/:path*',
};
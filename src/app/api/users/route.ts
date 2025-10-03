import { NextRequest } from 'next/server';
import { apiResponse } from '@/lib/api-response';
import { authenticateRequest } from '@/lib/auth-middleware';
import { userOperations } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    // Authenticate the request
    const user = await authenticateRequest(request);
    if (!user) {
      return createAuthErrorResponse();
    }

    // Check if user has admin permissions
    if (!user.permissions.includes('admin:view')) {
      return apiResponse(403, 'Access denied.', null, ['Insufficient permissions']);
    }

    // Return users without passwords
    const usersWithoutPasswords = userOperations.findAll().map(({ password, ...user }) => user);

    return apiResponse(200, 'Users retrieved successfully.', usersWithoutPasswords);

  } catch (error) {
    console.error(error);
    return apiResponse(500, 'Internal server error.', null, ['An unexpected error occurred']);
  }
}

function createAuthErrorResponse() {
  return apiResponse(401, 'Authentication required.', null, ['Invalid or missing token']);
}

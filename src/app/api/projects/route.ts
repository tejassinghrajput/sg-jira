import { NextRequest } from 'next/server';
import { apiResponse } from '@/lib/api-response';
import { authenticateRequest } from '@/lib/auth-middleware';
import { projectOperations } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    // Authenticate the request
    const user = await authenticateRequest(request);
    if (!user) {
      return createAuthErrorResponse();
    }

    const projects = projectOperations.findAll();
    return apiResponse(200, 'Projects retrieved successfully.', projects);

  } catch (error) {
    console.error(error);
    return apiResponse(500, 'Internal server error.', null, ['An unexpected error occurred']);
  }
}

function createAuthErrorResponse() {
  return apiResponse(401, 'Authentication required.', null, ['Invalid or missing token']);
}

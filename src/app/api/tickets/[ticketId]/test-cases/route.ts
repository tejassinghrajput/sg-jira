import { NextRequest } from 'next/server';
import { testCases } from '@/lib/data';
import { apiResponse } from '@/lib/api-response';
import { authenticateRequest } from '@/lib/auth-middleware';

export async function GET(
  request: NextRequest,
  { params }: { params: { ticketId: string } }
) {
  try {
    // Authenticate the request
    const user = await authenticateRequest(request);
    if (!user) {
      return createAuthErrorResponse();
    }

    const ticketId = parseInt(params.ticketId);
    const ticketTestCases = testCases.filter(tc => tc.ticketId === ticketId);

    return apiResponse(200, 'Test cases retrieved successfully.', ticketTestCases);

  } catch (error) {
    console.error(error);
    return apiResponse(500, 'Internal server error.', null, ['An unexpected error occurred']);
  }
}

function createAuthErrorResponse() {
  return apiResponse(401, 'Authentication required.', null, ['Invalid or missing token']);
}

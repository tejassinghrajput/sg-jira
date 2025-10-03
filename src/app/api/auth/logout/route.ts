import { apiResponse } from '@/lib/api-response';

export async function POST(req: Request) {
  try {
    // Token removal is handled on the client side
    return apiResponse(200, 'Logout successful.');
  } catch (error) {
    console.error(error);
    return apiResponse(500, 'Internal server error.');
  }
}

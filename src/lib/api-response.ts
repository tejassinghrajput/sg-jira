import { NextResponse } from 'next/server';

interface ApiResponse<T> {
  message: string;
  data: T | null;
  errors: any[] | null;
}

export function apiResponse<T>(status: number, message: string, data: T | null = null, errors: any[] | null = null) {
  const response: ApiResponse<T> = { message, data, errors };
  return new NextResponse(JSON.stringify(response), {
    status,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}

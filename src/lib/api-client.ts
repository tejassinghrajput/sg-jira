"use client";

import { useAuth } from '@/hooks/use-auth';
import { getTokenFromStorage } from '@/lib/jwt';

export class ApiClient {
  private baseUrl: string;
  private refreshToken: () => Promise<boolean>;

  constructor(baseUrl: string = '', refreshToken: () => Promise<boolean>) {
    this.baseUrl = baseUrl;
    this.refreshToken = refreshToken;
  }

  private async makeRequest(url: string, options: RequestInit = {}): Promise<Response> {
    const fullUrl = `${this.baseUrl}${url}`;
    const token = getTokenFromStorage();
    
    const defaultOptions: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
        ...options.headers,
      },
    };

    const response = await fetch(fullUrl, { ...defaultOptions, ...options });

    // If token is expired, try to refresh and retry once
    if (response.status === 401 && !url.includes('/auth/')) {
      const refreshSuccess = await this.refreshToken();
      if (refreshSuccess) {
        const newToken = getTokenFromStorage();
        const retryOptions = {
          ...defaultOptions,
          headers: {
            ...defaultOptions.headers,
            'Authorization': `Bearer ${newToken}`,
          },
        };
        return fetch(fullUrl, { ...retryOptions, ...options });
      }
    }

    return response;
  }

  async get(url: string, options: RequestInit = {}) {
    return this.makeRequest(url, { ...options, method: 'GET' });
  }

  async post(url: string, data?: any, options: RequestInit = {}) {
    return this.makeRequest(url, {
      ...options,
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async put(url: string, data?: any, options: RequestInit = {}) {
    return this.makeRequest(url, {
      ...options,
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async delete(url: string, options: RequestInit = {}) {
    return this.makeRequest(url, { ...options, method: 'DELETE' });
  }
}

export function useApiClient() {
  const { refreshToken } = useAuth();
  return new ApiClient('', refreshToken);
}

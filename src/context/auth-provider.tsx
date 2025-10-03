"use client";

import type { ReactNode } from 'react';
import { createContext, useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import type { User } from '@/lib/types';
import { getTokenFromStorage, setTokenInStorage, removeTokenFromStorage } from '@/lib/jwt';

interface AuthContextType {
  currentUser: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<boolean>;
  loading: boolean;
  hasPermission: (permission: string) => boolean;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  // Check for existing session on mount
  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const token = getTokenFromStorage();
      if (!token) {
        console.log('No token found in localStorage');
        setLoading(false);
        return;
      }

      console.log('Checking session with token...');
      const response = await fetch('/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      console.log('Session check response:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('User data received:', data.data);
        setCurrentUser(data.data);
      } else if (response.status === 401) {
        console.log('Token expired, attempting refresh...');
        // Try to refresh token
        const refreshSuccess = await refreshToken();
        if (refreshSuccess) {
          console.log('Token refreshed successfully, retrying...');
          // Retry getting user data
          const newToken = getTokenFromStorage();
          const retryResponse = await fetch('/api/auth/me', {
            headers: {
              'Authorization': `Bearer ${newToken}`,
            },
          });
          if (retryResponse.ok) {
            const retryData = await retryResponse.json();
            setCurrentUser(retryData.data);
          }
        } else {
          console.log('Token refresh failed');
          removeTokenFromStorage();
        }
      }
    } catch (error) {
      console.error('Session check failed:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (loading) return;

    const isAuthPage = pathname === '/';
    
    if (!currentUser && !isAuthPage) {
      router.push('/');
    }
    if (currentUser && isAuthPage) {
      router.push('/dashboard');
    }
  }, [currentUser, pathname, router, loading]);

  const login = async (email: string, password: string) => {
    try {
      console.log('Attempting login for:', email);
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      console.log('Login response:', response.status, data);

      if (response.ok) {
        if (data.data && data.data.user && data.data.token) {
          console.log('Login successful, setting user and token:', data.data.user);
          setTokenInStorage(data.data.token);
          setCurrentUser(data.data.user);
          
          // Let the useEffect handle the redirect to avoid race conditions
          return { success: true };
        } else {
          console.error('No user data or token in response:', data);
          return { success: false, error: 'Invalid response format' };
        }
      } else {
        console.error('Login failed:', data.message);
        return { success: false, error: data.message };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Network error occurred' };
    }
  };

  const logout = async () => {
    try {
      const token = getTokenFromStorage();
      if (token) {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      removeTokenFromStorage();
      setCurrentUser(null);
      router.push('/');
    }
  };

  const refreshToken = async (): Promise<boolean> => {
    try {
      const token = getTokenFromStorage();
      if (!token) {
        console.log('No token to refresh');
        return false;
      }

      const response = await fetch('/api/auth/refresh', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        if (data.data && data.data.token) {
          setTokenInStorage(data.data.token);
          console.log('Token refreshed and stored');
          return true;
        }
      }
      
      return false;
    } catch (error) {
      console.error('Token refresh failed:', error);
      return false;
    }
  };

  const hasPermission = (permission: string): boolean => {
    return currentUser?.permissions?.includes(permission) || false;
  };

  const value = { currentUser, login, logout, refreshToken, loading, hasPermission };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

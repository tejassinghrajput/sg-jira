"use client";

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { users } from '@/lib/data';
import type { User } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Logo } from '@/components/logo';
import { Label } from '@/components/ui/label';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const { login, loading, currentUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (currentUser) {
      router.push('/dashboard');
    }
  }, [currentUser, router]);

  const handleLogin = () => {
    if (selectedUserId) {
      const userToLogin = users.find(u => u.id === parseInt(selectedUserId));
      if (userToLogin) {
        login(userToLogin);
      }
    }
  };

  if (loading) {
      return (
          <div className="flex h-screen w-full items-center justify-center">
              <div className="text-muted-foreground">Loading...</div>
          </div>
      );
  }
  
  if (currentUser) {
    return (
        <div className="flex h-screen w-full items-center justify-center">
            <div className="text-muted-foreground">Redirecting...</div>
        </div>
    );
  }


  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-md">
          <CardHeader className="items-center text-center">
            <Logo />
            <CardTitle className="text-2xl pt-4">Welcome Back</CardTitle>
            <CardDescription>Shiglobal Internal Management System</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="user-select">Simulate Login As:</Label>
                <Select onValueChange={setSelectedUserId} value={selectedUserId || undefined}>
                  <SelectTrigger id="user-select" className="w-full">
                    <SelectValue placeholder="Select User" />
                  </SelectTrigger>
                  <SelectContent>
                    {users.map((user: User) => (
                      <SelectItem key={user.id} value={user.id.toString()}>
                        {user.name} ({user.role})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleLogin} disabled={!loading && !selectedUserId} className="w-full">
                {loading ? 'Logging in...' : 'Login'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

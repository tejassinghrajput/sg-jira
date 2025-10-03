"use client";

import { useAuth } from '@/hooks/use-auth';
import { ProjectStatusOverview } from '@/components/dashboard/project-status-chart';
import { MyOpenTickets } from '@/components/dashboard/my-open-tickets';
import { QaHealthCheck } from '@/components/dashboard/qa-health-check';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ShieldAlert } from 'lucide-react';

export default function DashboardPage() {
  const { hasPermission } = useAuth();

  if (!hasPermission('dashboard:view')) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <ShieldAlert className="w-16 h-16 text-destructive mb-4" />
        <h1 className="text-2xl font-bold">Access Denied</h1>
        <p className="text-muted-foreground">You don't have permission to view the dashboard.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {hasPermission('dashboard:view:project-metrics') && <ProjectStatusOverview />}
        {hasPermission('ticket:view') && <MyOpenTickets />}
        {hasPermission('testcase:view') && <QaHealthCheck />}
        <RecentActivity />
      </div>
    </div>
  );
}

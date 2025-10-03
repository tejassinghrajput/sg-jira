import { ProjectStatusOverview } from '@/components/dashboard/project-status-chart';
import { MyOpenTickets } from '@/components/dashboard/my-open-tickets';
import { QaHealthCheck } from '@/components/dashboard/qa-health-check';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <ProjectStatusOverview />
        <MyOpenTickets />
        <QaHealthCheck />
        <RecentActivity />
      </div>
    </div>
  );
}

"use client";

import { useAuth } from '@/hooks/use-auth';
import { tickets as allTickets, projects as allProjects, testCases as allTestCases } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function QaHealthCheck() {
  const { currentUser } = useAuth();
  if (!currentUser) return null;

  const userProjectIds = allProjects
    .filter(p => p.assignedUsers.includes(currentUser.id))
    .map(p => p.id);
  
  const userTickets = allTickets.filter(t => userProjectIds.includes(t.projectId));
  const userTicketIds = userTickets.map(t => t.id);

  const totalOpenBugs = userTickets.filter(
    (ticket) => ticket.type === 'Bug' && ticket.status !== 'Done'
  ).length;

  const relevantTestCases = allTestCases.filter(tc => userTicketIds.includes(tc.ticketId));
  const passedCount = relevantTestCases.filter((tc) => tc.status === 'Passed').length;
  const failedCount = relevantTestCases.filter((tc) => tc.status === 'Failed').length;

  const totalPassFail = passedCount + failedCount;
  const passRate = totalPassFail > 0 ? (passedCount / totalPassFail) * 100 : 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle>QA Health Check</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <p className="text-4xl font-bold">{totalOpenBugs}</p>
          <p className="text-sm text-muted-foreground">Total Open Bugs</p>
        </div>
        <div className="text-center">
          <p className="text-4xl font-bold">{passRate.toFixed(1)}%</p>
          <p className="text-sm text-muted-foreground">Test Case Pass Rate</p>
        </div>
      </CardContent>
    </Card>
  );
}

"use client";

import { useAuth } from '@/hooks/use-auth';
import { tickets as allTickets, projects as allProjects, testCases as allTestCases } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Bug, CheckCircle, XCircle, AlertTriangle, TrendingUp } from 'lucide-react';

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
  const pendingCount = relevantTestCases.filter((tc) => tc.status === 'Pending').length;

  const totalPassFail = passedCount + failedCount;
  const passRate = totalPassFail > 0 ? (passedCount / totalPassFail) * 100 : 100;
  const totalTestCases = relevantTestCases.length;

  const getHealthStatus = () => {
    if (passRate >= 90 && totalOpenBugs <= 2) return { status: 'Excellent', color: 'text-green-600', icon: <CheckCircle className="h-4 w-4" /> };
    if (passRate >= 80 && totalOpenBugs <= 5) return { status: 'Good', color: 'text-blue-600', icon: <TrendingUp className="h-4 w-4" /> };
    if (passRate >= 70 && totalOpenBugs <= 10) return { status: 'Fair', color: 'text-yellow-600', icon: <AlertTriangle className="h-4 w-4" /> };
    return { status: 'Needs Attention', color: 'text-red-600', icon: <XCircle className="h-4 w-4" /> };
  };

  const healthStatus = getHealthStatus();

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-base font-medium">QA Health Check</CardTitle>
        <Badge 
          variant="outline" 
          className={`text-xs ${healthStatus.color}`}
        >
          <div className="flex items-center space-x-1">
            {healthStatus.icon}
            <span>{healthStatus.status}</span>
          </div>
        </Badge>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center space-x-2">
              <Bug className="h-5 w-5 text-red-500" />
              <p className="text-2xl font-bold">{totalOpenBugs}</p>
            </div>
            <p className="text-xs text-muted-foreground">Open Bugs</p>
          </div>
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <p className="text-2xl font-bold">{passRate.toFixed(1)}%</p>
            </div>
            <p className="text-xs text-muted-foreground">Pass Rate</p>
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Test Case Pass Rate</span>
              <span className="font-medium">{passRate.toFixed(1)}%</span>
            </div>
            <Progress value={passRate} className="h-2" />
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="space-y-1">
              <div className="flex items-center justify-center space-x-1">
                <CheckCircle className="h-3 w-3 text-green-500" />
                <span className="text-sm font-medium">{passedCount}</span>
              </div>
              <p className="text-xs text-muted-foreground">Passed</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-center space-x-1">
                <XCircle className="h-3 w-3 text-red-500" />
                <span className="text-sm font-medium">{failedCount}</span>
              </div>
              <p className="text-xs text-muted-foreground">Failed</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-center space-x-1">
                <AlertTriangle className="h-3 w-3 text-yellow-500" />
                <span className="text-sm font-medium">{pendingCount}</span>
              </div>
              <p className="text-xs text-muted-foreground">Pending</p>
            </div>
          </div>
        </div>

        <div className="text-center text-xs text-muted-foreground">
          {totalTestCases} total test cases
        </div>
      </CardContent>
    </Card>
  );
}

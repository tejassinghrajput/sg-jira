"use client";

import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth';
import { tickets as allTickets, projects as allProjects } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Clock, Play, Bug, CheckCircle, ExternalLink, Activity } from 'lucide-react';
import type { TicketStatus, TicketType } from '@/lib/types';

const STATUS_COLORS: Record<TicketStatus, string> = {
  'To Do': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
  'In Progress': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
  'In QA': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
  'Done': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
};

const STATUS_ICONS: Record<TicketStatus, React.ReactNode> = {
  'To Do': <Clock className="h-3 w-3" />,
  'In Progress': <Play className="h-3 w-3" />,
  'In QA': <Bug className="h-3 w-3" />,
  'Done': <CheckCircle className="h-3 w-3" />,
};

const TYPE_ICONS: Record<TicketType, React.ReactNode> = {
  'Story': <CheckCircle className="h-3 w-3 text-green-500" />,
  'Bug': <Bug className="h-3 w-3 text-red-500" />,
};

export function RecentActivity() {
  const { currentUser } = useAuth();
  if (!currentUser) return null;

  const userProjectIds = allProjects
    .filter(p => p.assignedUsers.includes(currentUser.id))
    .map(p => p.id);

  const recentTickets = allTickets.filter(t => userProjectIds.includes(t.projectId)).slice(0, 5);

  const getProjectName = (projectId: number) => {
    return allProjects.find(p => p.id === projectId)?.name || 'Unknown Project';
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-base font-medium">Recent Activity</CardTitle>
        <div className="flex items-center space-x-1">
          <Activity className="h-4 w-4 text-muted-foreground" />
          <Badge variant="outline" className="text-xs">
            {recentTickets.length} Items
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[300px]">
          {recentTickets.length > 0 ? (
            <div className="space-y-0">
              {recentTickets.map((ticket, index) => (
                <div key={ticket.id}>
                  <div className="p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex items-start justify-between space-x-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-2">
                          {TYPE_ICONS[ticket.type]}
                          <Link 
                            href={`/projects/${ticket.projectId}?ticket=${ticket.jiraKey}`}
                            className="text-sm font-medium hover:underline truncate"
                          >
                            {ticket.title}
                          </Link>
                        </div>
                        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                          <span className="font-mono">{ticket.jiraKey}</span>
                          <span>•</span>
                          <span className="truncate">{getProjectName(ticket.projectId)}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge 
                          variant="secondary" 
                          className={`text-xs ${STATUS_COLORS[ticket.status]}`}
                        >
                          <div className="flex items-center space-x-1">
                            {STATUS_ICONS[ticket.status]}
                            <span>{ticket.status}</span>
                          </div>
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0"
                          asChild
                        >
                          <Link href={`/projects/${ticket.projectId}?ticket=${ticket.jiraKey}`}>
                            <ExternalLink className="h-3 w-3" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                  {index < recentTickets.length - 1 && <Separator />}
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground p-8">
              <div className="text-center space-y-2">
                <Activity className="h-8 w-8 mx-auto text-muted-foreground/50" />
                <p className="text-sm font-medium">No recent activity</p>
                <p className="text-xs">Activity will appear here as it happens</p>
              </div>
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

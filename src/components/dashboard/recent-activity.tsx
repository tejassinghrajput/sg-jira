"use client";

import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth';
import { tickets as allTickets, projects as allProjects } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

export function RecentActivity() {
  const { currentUser } = useAuth();
  if (!currentUser) return null;

  const userProjectIds = allProjects
    .filter(p => p.assignedUsers.includes(currentUser.id))
    .map(p => p.id);

  const recentTickets = allTickets.filter(t => userProjectIds.includes(t.projectId)).slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px]">
          {recentTickets.length > 0 ? (
            <ul className="space-y-4">
              {recentTickets.map((ticket) => (
                <li key={ticket.id} className="text-sm">
                  <Link href={`/projects/${ticket.projectId}?ticket=${ticket.jiraKey}`} className="hover:underline">
                    <p className="font-semibold truncate">{ticket.title}</p>
                  </Link>
                  <p className="text-muted-foreground">
                    {ticket.jiraKey} - Status: {ticket.status}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              No recent activity.
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

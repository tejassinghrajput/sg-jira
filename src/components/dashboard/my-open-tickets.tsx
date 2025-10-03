"use client";

import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth';
import { tickets as allTickets, projects as allProjects } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

export function MyOpenTickets() {
  const { currentUser } = useAuth();
  if (!currentUser) return null;

  const openTickets = allTickets.filter(
    (ticket) => ticket.assigneeId === currentUser.id && ticket.status !== 'Done'
  );

  const getProjectName = (projectId: number) => {
    return allProjects.find(p => p.id === projectId)?.name || 'Unknown Project';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Open Tickets</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px]">
          {openTickets.length > 0 ? (
            <ul className="space-y-4">
              {openTickets.map((ticket) => (
                <li key={ticket.id} className="text-sm">
                  <Link href={`/projects/${ticket.projectId}?ticket=${ticket.jiraKey}`} className="hover:underline">
                    <p className="font-semibold truncate">{ticket.title}</p>
                  </Link>
                  <p className="text-muted-foreground">
                    {ticket.jiraKey} - {getProjectName(ticket.projectId)}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              No open tickets.
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

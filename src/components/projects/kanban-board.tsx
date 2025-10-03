"use client";

import type { Ticket, User, TicketStatus } from '@/lib/types';
import { TicketCard } from './ticket-card';
import { ScrollArea } from '@/components/ui/scroll-area';

interface KanbanBoardProps {
  tickets: Ticket[];
  users: User[];
  onTicketClick: (ticket: Ticket) => void;
  canViewTickets: boolean;
  canCreateTickets: boolean;
  canUpdateStatus: boolean;
}

const STATUSES: TicketStatus[] = ['To Do', 'In Progress', 'In QA', 'Done'];

export function KanbanBoard({ 
  tickets, 
  users, 
  onTicketClick, 
  canViewTickets, 
  canCreateTickets, 
  canUpdateStatus 
}: KanbanBoardProps) {
  if (!canViewTickets) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center text-muted-foreground">
          <p>You don't have permission to view tickets.</p>
        </div>
      </div>
    );
  }

  const ticketsByStatus = STATUSES.reduce((acc, status) => {
    acc[status] = tickets.filter(ticket => ticket.status === status);
    return acc;
  }, {} as Record<TicketStatus, Ticket[]>);

  return (
    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 h-full min-h-0">
      {STATUSES.map(status => (
        <div key={status} className="flex flex-col bg-muted/50 rounded-lg h-full">
          <h2 className="p-4 text-lg font-semibold border-b">
            {status} ({ticketsByStatus[status].length})
            {canUpdateStatus && (
              <span className="ml-2 text-xs text-muted-foreground">(Draggable)</span>
            )}
          </h2>
          <ScrollArea className="flex-1">
            <div className="space-y-4 p-4">
              {ticketsByStatus[status].map(ticket => (
                <TicketCard
                  key={ticket.id}
                  ticket={ticket}
                  user={users.find(u => u.id === ticket.assigneeId)}
                  onClick={() => onTicketClick(ticket)}
                  canView={canViewTickets}
                  canUpdate={canUpdateStatus}
                />
              ))}
              {ticketsByStatus[status].length === 0 && (
                <div className="text-center text-sm text-muted-foreground pt-4">No tickets</div>
              )}
            </div>
          </ScrollArea>
        </div>
      ))}
    </div>
  );
}

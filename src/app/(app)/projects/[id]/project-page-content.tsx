"use client";

import { useState, useMemo } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { users } from '@/lib/data';
import type { Ticket, Project } from '@/lib/types';
import { KanbanBoard } from '@/components/projects/kanban-board';
import { TicketDetailsModal } from '@/components/projects/ticket-details-modal';
import { Button } from '@/components/ui/button';

interface ProjectPageContentProps {
  project: Project;
  tickets: Ticket[];
}

export function ProjectPageContent({ project, tickets }: ProjectPageContentProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { hasPermission } = useAuth();
  
  const selectedTicketKey = searchParams.get('ticket');
  
  const selectedTicket = useMemo(() => {
    if (!selectedTicketKey) return null;
    return tickets.find(t => t.jiraKey === selectedTicketKey) || null;
  }, [selectedTicketKey, tickets]);

  const onTicketSelect = (ticket: Ticket) => {
    router.push(`/projects/${project.id}?ticket=${ticket.jiraKey}`);
  };

  const onModalClose = () => {
    router.push(`/projects/${project.id}`);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold tracking-tight">{project.name}</h1>
        {hasPermission('ticket:create') && (
          <div className="flex gap-2">
            <Button>Add Ticket</Button>
          </div>
        )}
      </div>
      <KanbanBoard 
        tickets={tickets} 
        users={users} 
        onTicketClick={onTicketSelect}
        canViewTickets={hasPermission('ticket:view')}
        canCreateTickets={hasPermission('ticket:create')}
        canUpdateStatus={hasPermission('ticket:update:status')}
      />
      {selectedTicket && (
        <TicketDetailsModal 
          ticket={selectedTicket} 
          isOpen={!!selectedTicketKey} 
          onClose={onModalClose}
          canViewTickets={hasPermission('ticket:view')}
          canUpdateDetails={hasPermission('ticket:update:details')}
          canUpdateAssignee={hasPermission('ticket:update:assignee')}
          canUpdateStatus={hasPermission('ticket:update:status')}
          canViewTestCases={hasPermission('testcase:view')}
        />
      )}
    </div>
  );
}

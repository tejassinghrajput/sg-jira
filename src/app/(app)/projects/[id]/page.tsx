"use client";

import { useState, useMemo, Suspense } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { projects, tickets, users } from '@/lib/data';
import type { Ticket } from '@/lib/types';
import { KanbanBoard } from '@/components/projects/kanban-board';
import { TicketDetailsModal } from '@/components/projects/ticket-details-modal';
import { Button } from '@/components/ui/button';

function ProjectPageContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { currentUser } = useAuth();
  
  const projectId = parseInt(params.id as string);
  const selectedTicketKey = searchParams.get('ticket');

  const project = useMemo(() => projects.find(p => p.id === projectId), [projectId]);
  const projectTickets = useMemo(() => tickets.filter(t => t.projectId === projectId), [projectId]);
  
  const selectedTicket = useMemo(() => {
    if (!selectedTicketKey) return null;
    return tickets.find(t => t.jiraKey === selectedTicketKey) || null;
  }, [selectedTicketKey]);

  const onTicketSelect = (ticket: Ticket) => {
    router.push(`/projects/${projectId}?ticket=${ticket.jiraKey}`);
  };

  const onModalClose = () => {
    router.push(`/projects/${projectId}`);
  };

  if (!project) {
    return <div>Project not found.</div>;
  }
  
  const canManage = currentUser?.role === 'Administrator' || currentUser?.role === 'Project Manager';

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold tracking-tight">{project.name}</h1>
          {canManage && (
              <div className="flex gap-2">
                  <Button>Add Ticket</Button>
              </div>
          )}
      </div>
      <KanbanBoard tickets={projectTickets} users={users} onTicketClick={onTicketSelect} />
      {selectedTicket && <TicketDetailsModal ticket={selectedTicket} isOpen={!!selectedTicketKey} onClose={onModalClose} />}
    </div>
  );
}

export default function ProjectPage() {
    return (
        <Suspense fallback={<div>Loading project...</div>}>
            <ProjectPageContent />
        </Suspense>
    )
}

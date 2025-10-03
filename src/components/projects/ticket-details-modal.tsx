"use client";

import type { Ticket } from '@/lib/types';
import { users } from '@/lib/data';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TestCasesTab } from './test-cases-tab';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';

interface TicketDetailsModalProps {
  ticket: Ticket;
  isOpen: boolean;
  onClose: () => void;
  canViewTickets: boolean;
  canUpdateDetails: boolean;
  canUpdateAssignee: boolean;
  canUpdateStatus: boolean;
  canViewTestCases: boolean;
}

export function TicketDetailsModal({ 
  ticket, 
  isOpen, 
  onClose, 
  canViewTickets, 
  canUpdateDetails, 
  canUpdateAssignee, 
  canUpdateStatus, 
  canViewTestCases 
}: TicketDetailsModalProps) {
  const assignee = users.find(u => u.id === ticket.assigneeId);
  const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('');

  const statusColors: Record<Ticket['status'], string> = {
    'To Do': 'bg-gray-500',
    'In Progress': 'bg-yellow-500',
    'In QA': 'bg-blue-500',
    'Done': 'bg-green-500',
  };

  if (!canViewTickets) {
    return (
      <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Access Denied</DialogTitle>
          </DialogHeader>
          <p className="text-muted-foreground">You don't have permission to view this ticket.</p>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col p-0 gap-0">
        <DialogHeader className="p-6 pb-4 border-b">
          <DialogTitle className="text-2xl truncate pr-10">
            {ticket.jiraKey}: {ticket.title}
            {canUpdateDetails && (
              <span className="ml-2 text-sm text-muted-foreground">(Editable)</span>
            )}
          </DialogTitle>
        </DialogHeader>
        <div className="grid md:grid-cols-3 flex-1 min-h-0">
          <ScrollArea className="md:col-span-2 p-6">
            <div className="prose dark:prose-invert max-w-none">
                <h3 className="font-semibold text-lg mb-2">Description</h3>
                <p className="text-sm text-muted-foreground">{ticket.description}</p>
            </div>
          </ScrollArea>
          
          <div className="flex flex-col gap-4 border-l bg-muted/50 p-6">
            <div className="space-y-4 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Status:</span>
                  <div className="flex items-center gap-2">
                    <Badge className={statusColors[ticket.status]}>{ticket.status}</Badge>
                    {canUpdateStatus && (
                      <span className="text-xs text-muted-foreground">(Editable)</span>
                    )}
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Assignee:</span>
                  <div className="flex items-center gap-2">
                     {assignee && (
                        <Avatar className="h-6 w-6">
                            <AvatarImage src={assignee.avatar} />
                            <AvatarFallback>{getInitials(assignee.name)}</AvatarFallback>
                        </Avatar>
                     )}
                     <span>{assignee?.name || 'Unassigned'}</span>
                     {canUpdateAssignee && (
                       <span className="text-xs text-muted-foreground">(Editable)</span>
                     )}
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Type:</span> 
                  <Badge variant="secondary">{ticket.type}</Badge>
                </div>
            </div>
            
             <div className="flex-1 flex flex-col min-h-0">
                <Tabs defaultValue="test-cases" className="flex-1 flex flex-col min-h-0">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="comments">Comments</TabsTrigger>
                    {canViewTestCases && (
                      <TabsTrigger value="test-cases">Test Cases</TabsTrigger>
                    )}
                  </TabsList>
                  <TabsContent value="comments" className="flex-1 overflow-y-auto p-1 mt-2">
                    <p className="text-sm text-muted-foreground h-full flex items-center justify-center">Comments UI placeholder.</p>
                  </TabsContent>
                  {canViewTestCases && (
                    <TabsContent value="test-cases" className="flex-1 overflow-y-auto mt-2">
                      <TestCasesTab 
                        ticketId={ticket.id} 
                        canView={canViewTestCases}
                        canCreate={canViewTestCases} // You might want to add specific create permission
                        canUpdate={canViewTestCases} // You might want to add specific update permission
                        canDelete={canViewTestCases} // You might want to add specific delete permission
                        canCreateBug={canViewTestCases} // You might want to add specific bug creation permission
                      />
                    </TabsContent>
                  )}
                </Tabs>
            </div>

             <div>
              <h3 className="font-semibold text-base mb-2">Linked Tickets</h3>
              {ticket.linkedTickets.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {ticket.linkedTickets.map(key => (
                    <a href="#" key={key} onClick={(e) => e.preventDefault()} className="text-sm text-primary hover:underline">
                      {key}
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">None</p>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

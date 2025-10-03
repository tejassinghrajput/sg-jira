"use client";

import type { Ticket, User } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Badge } from '@/components/ui/badge';
import { Bug, CheckCircle } from 'lucide-react';

interface TicketCardProps {
  ticket: Ticket;
  user?: User;
  onClick: () => void;
  canView: boolean;
  canUpdate: boolean;
}

export function TicketCard({ ticket, user, onClick, canView, canUpdate }: TicketCardProps) {
  const getInitials = (name: string) => {
    return name.split(' ').map((n) => n[0]).join('');
  };

  const TicketIcon = ticket.type === 'Bug' ? Bug : CheckCircle;
  const iconColor = ticket.type === 'Bug' ? 'text-destructive' : 'text-green-500';

  if (!canView) {
    return (
      <Card className="opacity-50">
        <CardContent className="p-3 space-y-3">
          <p className="font-medium text-sm text-muted-foreground">Access Denied</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card 
      className={`transition-colors ${canUpdate ? 'hover:bg-muted/80 cursor-pointer' : 'cursor-default'}`} 
      onClick={canUpdate ? onClick : undefined}
    >
      <CardContent className="p-3 space-y-3">
        <p className="font-medium text-sm text-primary-text leading-tight">{ticket.title}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TicketIcon className={`h-4 w-4 ${iconColor}`} />
            <span className="text-xs font-semibold text-muted-foreground">{ticket.jiraKey}</span>
            {!canUpdate && (
              <Badge variant="secondary" className="text-xs">Read Only</Badge>
            )}
          </div>
          {user && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                  </Avatar>
                </TooltipTrigger>
                <TooltipContent>{user.name}</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

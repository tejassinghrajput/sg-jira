"use client";

import { useAuth } from '@/hooks/use-auth';
import { projects, users } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Badge } from '@/components/ui/badge';

export function ProjectManagementTab() {
  const { hasPermission } = useAuth();
    const getInitials = (name: string) => {
        return name.split(' ').map((n) => n[0]).join('');
    };

  if (!hasPermission('admin:view')) {
    return (
      <Card>
        <CardContent className="text-center py-8">
          <p className="text-muted-foreground">You don't have permission to view project management.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-base font-medium">Project Management</CardTitle>
        <Badge variant="outline" className="text-xs">
          {projects.length} Projects
        </Badge>
      </CardHeader>
      <CardContent className="p-0">
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[300px]">Project</TableHead>
                <TableHead className="w-[150px]">Jira Key</TableHead>
                <TableHead>Team Members</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.map(project => (
                <TableRow key={project.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium">
                    <div>
                      <div className="font-medium">{project.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {project.assignedUsers.length} member{project.assignedUsers.length !== 1 ? 's' : ''}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-mono text-xs">
                      {project.jiraProjectKey}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <div className="flex -space-x-2">
                        <TooltipProvider>
                          {project.assignedUsers.slice(0, 4).map(userId => {
                            const user = users.find(u => u.id === userId);
                            if (!user) return null;
                            return (
                              <Tooltip key={user.id}>
                                <TooltipTrigger>
                                  <Avatar className="h-8 w-8 border-2 border-background">
                                    <AvatarImage src={user.avatar} />
                                    <AvatarFallback className="text-xs">{getInitials(user.name)}</AvatarFallback>
                                  </Avatar>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p className="text-sm">{user.name}</p>
                                  <p className="text-xs text-muted-foreground">{user.role}</p>
                                </TooltipContent>
                              </Tooltip>
                            );
                          })}
                        </TooltipProvider>
                      </div>
                      {project.assignedUsers.length > 4 && (
                        <Badge variant="secondary" className="text-xs">
                          +{project.assignedUsers.length - 4} more
                        </Badge>
                      )}
                      {project.assignedUsers.length === 0 && (
                        <span className="text-xs text-muted-foreground">No members</span>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}

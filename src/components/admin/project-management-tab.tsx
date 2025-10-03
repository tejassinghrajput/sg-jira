"use client";

import { projects, users } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export function ProjectManagementTab() {
    const getInitials = (name: string) => {
        return name.split(' ').map((n) => n[0]).join('');
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>All Projects</CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Project Name</TableHead>
                            <TableHead>Jira Key</TableHead>
                            <TableHead>Assigned Users</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {projects.map(project => (
                            <TableRow key={project.id}>
                                <TableCell className="font-medium">{project.name}</TableCell>
                                <TableCell>{project.jiraProjectKey}</TableCell>
                                <TableCell>
                                    <div className="flex -space-x-2">
                                        <TooltipProvider>
                                            {project.assignedUsers.map(userId => {
                                                const user = users.find(u => u.id === userId);
                                                if (!user) return null;
                                                return (
                                                    <Tooltip key={user.id}>
                                                        <TooltipTrigger>
                                                            <Avatar className="border-2 border-background">
                                                                <AvatarImage src={user.avatar} />
                                                                <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                                                            </Avatar>
                                                        </TooltipTrigger>
                                                        <TooltipContent>
                                                            <p>{user.name}</p>
                                                        </TooltipContent>
                                                    </Tooltip>
                                                );
                                            })}
                                        </TooltipProvider>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}

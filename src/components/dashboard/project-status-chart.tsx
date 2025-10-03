"use client";

import { useAuth } from '@/hooks/use-auth';
import { tickets as allTickets, projects as allProjects } from '@/lib/data';
import type { TicketStatus } from '@/lib/types';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const STATUS_COLORS: Record<TicketStatus, string> = {
  'To Do': '#60A5FA', // blue-400
  'In Progress': '#FBBF24', // amber-400
  'In QA': '#F97316', // orange-500
  'Done': '#10B981', // emerald-500
};

export function ProjectStatusOverview() {
  const { currentUser } = useAuth();
  if (!currentUser) return null;

  const userProjectIds = allProjects
    .filter(p => p.assignedUsers.includes(currentUser.id))
    .map(p => p.id);

  const userTickets = allTickets.filter(t => userProjectIds.includes(t.projectId));

  const statusCounts = userTickets.reduce((acc, ticket) => {
    acc[ticket.status] = (acc[ticket.status] || 0) + 1;
    return acc;
  }, {} as Record<TicketStatus, number>);

  const chartData = Object.entries(statusCounts).map(([name, value]) => ({
    name: name as TicketStatus,
    value,
  }));
  
  const totalTickets = chartData.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>Project Status Overview</CardTitle>
      </CardHeader>
      <CardContent className="h-[300px] w-full">
        {totalTickets > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                nameKey="name"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.name]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            No ticket data available.
          </div>
        )}
      </CardContent>
    </Card>
  );
}

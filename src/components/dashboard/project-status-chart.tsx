"use client";

import { useAuth } from '@/hooks/use-auth';
import { tickets as allTickets, projects as allProjects } from '@/lib/data';
import type { TicketStatus } from '@/lib/types';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { CheckCircle, Clock, Play, Bug } from 'lucide-react';

const STATUS_COLORS: Record<TicketStatus, string> = {
  'To Do': '#3B82F6', // blue-500
  'In Progress': '#F59E0B', // amber-500
  'In QA': '#EF4444', // red-500
  'Done': '#10B981', // emerald-500
};

const STATUS_ICONS: Record<TicketStatus, React.ReactNode> = {
  'To Do': <Clock className="h-4 w-4" />,
  'In Progress': <Play className="h-4 w-4" />,
  'In QA': <Bug className="h-4 w-4" />,
  'Done': <CheckCircle className="h-4 w-4" />,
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
  const doneTickets = statusCounts['Done'] || 0;
  const completionRate = totalTickets > 0 ? (doneTickets / totalTickets) * 100 : 0;

  return (
    <Card className="lg:col-span-2">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-base font-medium">Project Status Overview</CardTitle>
        <Badge variant="outline" className="text-xs">
          {totalTickets} Total
        </Badge>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Completion Rate</span>
            <span className="font-medium">{completionRate.toFixed(1)}%</span>
          </div>
          <Progress value={completionRate} className="h-2" />
        </div>
        
        <Separator />
        
        <div className="h-[200px] w-full">
          {totalTickets > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={60}
                  fill="#8884d8"
                  dataKey="value"
                  nameKey="name"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.name]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value, name) => [value, name]}
                  labelStyle={{ color: 'hsl(var(--foreground))' }}
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--background))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              <div className="text-center space-y-2">
                <div className="text-4xl">📊</div>
                <p className="text-sm">No ticket data available</p>
              </div>
            </div>
          )}
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(statusCounts).map(([status, count]) => (
            <div key={status} className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                {STATUS_ICONS[status as TicketStatus]}
                <Badge 
                  variant="secondary" 
                  className="text-xs"
                  style={{ backgroundColor: STATUS_COLORS[status as TicketStatus] + '20', color: STATUS_COLORS[status as TicketStatus] }}
                >
                  {status}
                </Badge>
              </div>
              <span className="text-sm font-medium">{count}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

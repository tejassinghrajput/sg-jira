"use client";

import { useAuth } from '@/hooks/use-auth';
import { testCases as allTestCases } from '@/lib/data';
import type { TestCaseStatus } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Edit, Trash2, Bug } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface TestCasesTabProps {
  ticketId: number;
}

const statusColors: Record<TestCaseStatus, string> = {
  Passed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
  Failed: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
  Pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
};

export function TestCasesTab({ ticketId }: TestCasesTabProps) {
  const { currentUser } = useAuth();
  const testCases = allTestCases.filter(tc => tc.ticketId === ticketId);
  const isTester = currentUser?.role === 'Tester' || currentUser?.role === 'Administrator';

  return (
    <div className="space-y-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {testCases.map(tc => (
            <TableRow key={tc.id}>
              <TableCell className="font-medium">{tc.title}</TableCell>
              <TableCell>
                {isTester ? (
                  <Select defaultValue={tc.status}>
                    <SelectTrigger className="w-[120px] h-8">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Passed">Passed</SelectItem>
                      <SelectItem value="Failed">Failed</SelectItem>
                      <SelectItem value="Pending">Pending</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <Badge className={cn(statusColors[tc.status])}>{tc.status}</Badge>
                )}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                    {isTester && tc.status === 'Failed' && (
                        <Button size="sm" variant="destructive">
                            <Bug className="h-4 w-4 mr-2" /> Report Bug
                        </Button>
                    )}
                    {isTester && (
                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <Edit className="h-4 w-4" />
                                </Button>
                                </TooltipTrigger>
                                <TooltipContent>Edit</TooltipContent>
                            </Tooltip>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                                </TooltipTrigger>
                                <TooltipContent>Delete</TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {testCases.length === 0 && (
        <p className="text-center text-sm text-muted-foreground py-4">No test cases for this ticket.</p>
      )}
      {isTester && (
        <Button className="w-full">Add New Test Case</Button>
      )}
    </div>
  );
}

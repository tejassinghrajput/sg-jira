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
  canView: boolean;
  canCreate: boolean;
  canUpdate: boolean;
  canDelete: boolean;
  canCreateBug: boolean;
}

const statusColors: Record<TestCaseStatus, string> = {
  Passed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
  Failed: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
  Pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
};

export function TestCasesTab({ 
  ticketId, 
  canView, 
  canCreate, 
  canUpdate, 
  canDelete, 
  canCreateBug 
}: TestCasesTabProps) {
  const testCases = allTestCases.filter(tc => tc.ticketId === ticketId);

  if (!canView) {
    return (
      <div className="text-center text-muted-foreground py-4">
        You don't have permission to view test cases.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <h3 className="text-sm font-medium">Test Cases</h3>
          <Badge variant="outline" className="text-xs">
            {testCases.length} Total
          </Badge>
        </div>
        {canCreate && (
          <Button 
            size="sm"
            onClick={() => {
              
              // In a real app, this would open a modal or navigate to create test case page
            }}
          >
            Add Test Case
          </Button>
        )}
      </div>
      
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[400px]">Test Case</TableHead>
              <TableHead className="w-[150px]">Status</TableHead>
              <TableHead className="w-[200px]">Steps</TableHead>
              <TableHead className="w-[200px]">Expected Result</TableHead>
              <TableHead className="w-[120px] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {testCases.map(tc => (
              <TableRow key={tc.id} className="hover:bg-muted/50">
                <TableCell className="font-medium">
                  <div className="space-y-1">
                    <div className="font-medium">{tc.title}</div>
                    <div className="text-xs text-muted-foreground">ID: {tc.id}</div>
                  </div>
                </TableCell>
                <TableCell>
                  {canUpdate ? (
                    <Select 
                      defaultValue={tc.status}
                      onValueChange={(value) => {
                        
                        // In a real app, this would make an API call to update the test case status
                      }}
                    >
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
                <TableCell>
                  <div className="text-xs text-muted-foreground max-w-[200px] truncate">
                    {tc.steps}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-xs text-muted-foreground max-w-[200px] truncate">
                    {tc.expectedResult}
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                      {canCreateBug && tc.status === 'Failed' && (
                          <Button 
                            size="sm" 
                            variant="destructive"
                            className="h-7 px-2 text-xs"
                            onClick={() => {
                              
                              // In a real app, this would make an API call to create a bug report
                            }}
                          >
                              <Bug className="h-3 w-3 mr-1" /> Bug
                          </Button>
                      )}
                      {canUpdate && (
                          <TooltipProvider>
                              <Tooltip>
                                  <TooltipTrigger asChild>
                                  <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    className="h-7 w-7"
                                    onClick={() => {
                                      
                                      // In a real app, this would open an edit modal or navigate to edit page
                                    }}
                                  >
                                      <Edit className="h-3 w-3" />
                                  </Button>
                                  </TooltipTrigger>
                                  <TooltipContent>Edit</TooltipContent>
                              </Tooltip>
                          </TooltipProvider>
                      )}
                      {canDelete && (
                          <TooltipProvider>
                              <Tooltip>
                                  <TooltipTrigger asChild>
                                  <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    className="h-7 w-7 text-destructive hover:text-destructive hover:bg-destructive/10"
                                    onClick={() => {
                                      
                                      // In a real app, this would make an API call to delete the test case
                                    }}
                                  >
                                      <Trash2 className="h-3 w-3" />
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
      </div>
      
      {testCases.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <div className="space-y-2">
            <div className="text-4xl">🧪</div>
            <p className="text-sm font-medium">No test cases</p>
            <p className="text-xs">Add test cases to track quality assurance</p>
          </div>
        </div>
      )}
    </div>
  );
}

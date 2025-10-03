import { z } from 'zod';
import { UserRole, TicketStatus, TicketType, TestCaseStatus } from './types';

// Authentication schemas
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(6, 'New password must be at least 6 characters'),
});

// User schemas
export const createUserSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['Administrator', 'Project Manager', 'Tester', 'Developer']),
  avatar: z.string().url('Invalid avatar URL').optional(),
});

export const updateUserSchema = z.object({
  name: z.string().min(1, 'Name is required').optional(),
  email: z.string().email('Invalid email address').optional(),
  role: z.enum(['Administrator', 'Project Manager', 'Tester', 'Developer']).optional(),
  avatar: z.string().url('Invalid avatar URL').optional(),
});

// Project schemas
export const createProjectSchema = z.object({
  name: z.string().min(1, 'Project name is required'),
  jiraProjectKey: z.string().min(2, 'JIRA project key must be at least 2 characters').max(10, 'JIRA project key must be at most 10 characters'),
  assignedUsers: z.array(z.number()).default([]),
});

export const updateProjectSchema = z.object({
  name: z.string().min(1, 'Project name is required').optional(),
  jiraProjectKey: z.string().min(2, 'JIRA project key must be at least 2 characters').max(10, 'JIRA project key must be at most 10 characters').optional(),
  assignedUsers: z.array(z.number()).optional(),
});

// Ticket schemas
export const createTicketSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  status: z.enum(['To Do', 'In Progress', 'In QA', 'Done']).default('To Do'),
  type: z.enum(['Story', 'Bug']),
  assigneeId: z.number().min(1, 'Assignee ID is required'),
  projectId: z.number().min(1, 'Project ID is required'),
  moduleId: z.number().min(1, 'Module ID is required'),
  subModuleId: z.number().nullable().optional(),
  linkedTickets: z.array(z.string()).default([]),
});

export const updateTicketSchema = z.object({
  title: z.string().min(1, 'Title is required').optional(),
  description: z.string().min(1, 'Description is required').optional(),
  status: z.enum(['To Do', 'In Progress', 'In QA', 'Done']).optional(),
  type: z.enum(['Story', 'Bug']).optional(),
  assigneeId: z.number().min(1, 'Assignee ID is required').optional(),
  moduleId: z.number().min(1, 'Module ID is required').optional(),
  subModuleId: z.number().nullable().optional(),
  linkedTickets: z.array(z.string()).optional(),
});

export const updateTicketStatusSchema = z.object({
  status: z.enum(['To Do', 'In Progress', 'In QA', 'Done']),
});

// Module schemas
export const createModuleSchema = z.object({
  name: z.string().min(1, 'Module name is required'),
  projectId: z.number().min(1, 'Project ID is required'),
});

export const updateModuleSchema = z.object({
  name: z.string().min(1, 'Module name is required').optional(),
  projectId: z.number().min(1, 'Project ID is required').optional(),
});

// SubModule schemas
export const createSubModuleSchema = z.object({
  name: z.string().min(1, 'Sub-module name is required'),
  moduleId: z.number().min(1, 'Module ID is required'),
});

export const updateSubModuleSchema = z.object({
  name: z.string().min(1, 'Sub-module name is required').optional(),
  moduleId: z.number().min(1, 'Module ID is required').optional(),
});

// TestCase schemas
export const createTestCaseSchema = z.object({
  ticketId: z.number().min(1, 'Ticket ID is required'),
  title: z.string().min(1, 'Test case title is required'),
  steps: z.string().min(1, 'Test steps are required'),
  expectedResult: z.string().min(1, 'Expected result is required'),
  status: z.enum(['Passed', 'Failed', 'Pending']).default('Pending'),
});

export const updateTestCaseSchema = z.object({
  title: z.string().min(1, 'Test case title is required').optional(),
  steps: z.string().min(1, 'Test steps are required').optional(),
  expectedResult: z.string().min(1, 'Expected result is required').optional(),
  status: z.enum(['Passed', 'Failed', 'Pending']).optional(),
});

// Utility function to validate request bodies
export async function validateRequestBody<T>(req: Request, schema: z.ZodSchema<T>): Promise<{ success: true; data: T } | { success: false; errors: string[] }> {
  try {
    const body = await req.json();
    const result = schema.safeParse(body);
    
    if (result.success) {
      return { success: true, data: result.data };
    } else {
      const errors = result.error.errors.map(err => `${err.path.join('.')}: ${err.message}`);
      return { success: false, errors };
    }
  } catch (error) {
    return { success: false, errors: ['Invalid JSON in request body'] };
  }
}
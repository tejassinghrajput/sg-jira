export type UserRole = 'Administrator' | 'Project Manager' | 'Tester' | 'Developer';

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  avatar: string;
  permissions: string[];
}

export interface Project {
  id: number;
  name: string;
  jiraProjectKey: string;
  assignedUsers: number[];
}

export interface Module {
  id: number;
  name: string;
  projectId: number;
}

export interface SubModule {
  id: number;
  name: string;
  moduleId: number;
}

export type TicketStatus = 'To Do' | 'In Progress' | 'In QA' | 'Done';
export type TicketType = 'Story' | 'Bug';

export interface Ticket {
  id: number;
  jiraKey: string;
  title: string;
  description: string;
  status: TicketStatus;
  type: TicketType;
  assigneeId: number;
  projectId: number;
  moduleId: number;
  subModuleId: number | null;
  linkedTickets: string[];
}

export type TestCaseStatus = 'Passed' | 'Failed' | 'Pending';

export interface TestCase {
  id: number;
  ticketId: number;
  title: string;
  steps: string;
  expectedResult: string;
  status: TestCaseStatus;
}

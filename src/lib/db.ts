import type { Project, Module, SubModule, Ticket, TestCase, User } from './types';
import usersData from '../data/users.json';
import projectsData from '../data/projects.json';
import modulesData from '../data/modules.json';
import subModulesData from '../data/subModules.json';
import ticketsData from '../data/tickets.json';
import testCasesData from '../data/testCases.json';

// In-memory live data arrays
export let liveUsers: User[] = [...usersData as User[]];
export let liveProjects: Project[] = [...projectsData as Project[]];
export let liveModules: Module[] = [...modulesData as Module[]];
export let liveSubModules: SubModule[] = [...subModulesData as SubModule[]];
export let liveTickets: Ticket[] = [...ticketsData as Ticket[]];
export let liveTestCases: TestCase[] = [...testCasesData as TestCase[]];

// User CRUD operations
export const userOperations = {
  findAll: () => liveUsers,
  findById: (id: number) => liveUsers.find(user => user.id === id),
  findByEmail: (email: string) => liveUsers.find(user => user.email === email),
  create: (user: Omit<User, 'id'>) => {
    const newUser: User = {
      ...user,
      id: Math.max(...liveUsers.map(u => u.id), 0) + 1
    };
    liveUsers.push(newUser);
    return newUser;
  },
  update: (id: number, updates: Partial<Omit<User, 'id'>>) => {
    const index = liveUsers.findIndex(user => user.id === id);
    if (index === -1) return null;
    liveUsers[index] = { ...liveUsers[index], ...updates };
    return liveUsers[index];
  },
  delete: (id: number) => {
    const index = liveUsers.findIndex(user => user.id === id);
    if (index === -1) return false;
    liveUsers.splice(index, 1);
    return true;
  }
};

// Project CRUD operations
export const projectOperations = {
  findAll: () => liveProjects,
  findById: (id: number) => liveProjects.find(project => project.id === id),
  create: (project: Omit<Project, 'id'>) => {
    const newProject: Project = {
      ...project,
      id: Math.max(...liveProjects.map(p => p.id), 0) + 1
    };
    liveProjects.push(newProject);
    return newProject;
  },
  update: (id: number, updates: Partial<Omit<Project, 'id'>>) => {
    const index = liveProjects.findIndex(project => project.id === id);
    if (index === -1) return null;
    liveProjects[index] = { ...liveProjects[index], ...updates };
    return liveProjects[index];
  },
  delete: (id: number) => {
    const index = liveProjects.findIndex(project => project.id === id);
    if (index === -1) return false;
    liveProjects.splice(index, 1);
    return true;
  }
};

// Ticket CRUD operations
export const ticketOperations = {
  findAll: () => liveTickets,
  findById: (id: number) => liveTickets.find(ticket => ticket.id === id),
  findByProjectId: (projectId: number) => liveTickets.filter(ticket => ticket.projectId === projectId),
  create: (ticket: Omit<Ticket, 'id' | 'jiraKey'> & { projectKey: string }) => {
    // Generate JIRA key (e.g., VEN-126)
    const project = liveProjects.find(p => p.id === ticket.projectId);
    const projectKey = project?.jiraProjectKey || 'PROJ';
    const ticketNumber = Math.max(...liveTickets
      .filter(t => t.jiraKey.startsWith(projectKey))
      .map(t => parseInt(t.jiraKey.split('-')[1])), 0) + 1;
    
    const newTicket: Ticket = {
      ...ticket,
      id: Math.max(...liveTickets.map(t => t.id), 0) + 1,
      jiraKey: `${projectKey}-${ticketNumber}`,
      linkedTickets: ticket.linkedTickets || []
    };
    liveTickets.push(newTicket);
    return newTicket;
  },
  update: (id: number, updates: Partial<Omit<Ticket, 'id' | 'jiraKey'>>) => {
    const index = liveTickets.findIndex(ticket => ticket.id === id);
    if (index === -1) return null;
    liveTickets[index] = { ...liveTickets[index], ...updates };
    return liveTickets[index];
  },
  updateStatus: (id: number, status: Ticket['status']) => {
    const index = liveTickets.findIndex(ticket => ticket.id === id);
    if (index === -1) return null;
    liveTickets[index].status = status;
    return liveTickets[index];
  },
  delete: (id: number) => {
    const index = liveTickets.findIndex(ticket => ticket.id === id);
    if (index === -1) return false;
    liveTickets.splice(index, 1);
    return true;
  }
};

// Module CRUD operations
export const moduleOperations = {
  findAll: () => liveModules,
  findById: (id: number) => liveModules.find(module => module.id === id),
  findByProjectId: (projectId: number) => liveModules.filter(module => module.projectId === projectId),
  create: (module: Omit<Module, 'id'>) => {
    const newModule: Module = {
      ...module,
      id: Math.max(...liveModules.map(m => m.id), 0) + 1
    };
    liveModules.push(newModule);
    return newModule;
  },
  update: (id: number, updates: Partial<Omit<Module, 'id'>>) => {
    const index = liveModules.findIndex(module => module.id === id);
    if (index === -1) return null;
    liveModules[index] = { ...liveModules[index], ...updates };
    return liveModules[index];
  },
  delete: (id: number) => {
    const index = liveModules.findIndex(module => module.id === id);
    if (index === -1) return false;
    liveModules.splice(index, 1);
    return true;
  }
};

// SubModule CRUD operations
export const subModuleOperations = {
  findAll: () => liveSubModules,
  findById: (id: number) => liveSubModules.find(subModule => subModule.id === id),
  findByModuleId: (moduleId: number) => liveSubModules.filter(subModule => subModule.moduleId === moduleId),
  create: (subModule: Omit<SubModule, 'id'>) => {
    const newSubModule: SubModule = {
      ...subModule,
      id: Math.max(...liveSubModules.map(sm => sm.id), 0) + 1
    };
    liveSubModules.push(newSubModule);
    return newSubModule;
  },
  update: (id: number, updates: Partial<Omit<SubModule, 'id'>>) => {
    const index = liveSubModules.findIndex(subModule => subModule.id === id);
    if (index === -1) return null;
    liveSubModules[index] = { ...liveSubModules[index], ...updates };
    return liveSubModules[index];
  },
  delete: (id: number) => {
    const index = liveSubModules.findIndex(subModule => subModule.id === id);
    if (index === -1) return false;
    liveSubModules.splice(index, 1);
    return true;
  }
};

// TestCase CRUD operations
export const testCaseOperations = {
  findAll: () => liveTestCases,
  findById: (id: number) => liveTestCases.find(testCase => testCase.id === id),
  findByTicketId: (ticketId: number) => liveTestCases.filter(testCase => testCase.ticketId === ticketId),
  create: (testCase: Omit<TestCase, 'id'>) => {
    const newTestCase: TestCase = {
      ...testCase,
      id: Math.max(...liveTestCases.map(tc => tc.id), 0) + 1
    };
    liveTestCases.push(newTestCase);
    return newTestCase;
  },
  update: (id: number, updates: Partial<Omit<TestCase, 'id'>>) => {
    const index = liveTestCases.findIndex(testCase => testCase.id === id);
    if (index === -1) return null;
    liveTestCases[index] = { ...liveTestCases[index], ...updates };
    return liveTestCases[index];
  },
  delete: (id: number) => {
    const index = liveTestCases.findIndex(testCase => testCase.id === id);
    if (index === -1) return false;
    liveTestCases.splice(index, 1);
    return true;
  }
};
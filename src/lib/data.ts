import type { Project, Module, SubModule, Ticket, TestCase, User } from './types';
import usersData from '../data/users.json';
import projectsData from '../data/projects.json';
import modulesData from '../data/modules.json';
import subModulesData from '../data/subModules.json';
import ticketsData from '../data/tickets.json';
import testCasesData from '../data/testCases.json';

export const users: User[] = usersData as User[];
export const projects: Project[] = projectsData as Project[];
export const modules: Module[] = modulesData as Module[];
export const subModules: SubModule[] = subModulesData as SubModule[];
export const tickets: Ticket[] = ticketsData as Ticket[];
export const testCases: TestCase[] = testCasesData as TestCase[];

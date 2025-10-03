import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { ProjectPageContent } from './project-page-content';
import { projects, tickets } from '@/lib/data';

interface ProjectServerProps {
  projectId: number;
}

export async function ProjectServer({ projectId }: ProjectServerProps) {
  // For now, we'll use direct data access since we're in a mock environment
  // In a real app, you would authenticate and fetch from API
  
  const project = projects.find(p => p.id === projectId);
  if (!project) {
    redirect('/dashboard');
  }

  const projectTickets = tickets.filter(t => t.projectId === projectId);

  return (
    <ProjectPageContent 
      project={project} 
      tickets={projectTickets} 
    />
  );
}

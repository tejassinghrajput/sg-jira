import { Suspense } from 'react';
import { ProjectServer } from './project-server';

interface ProjectPageProps {
  params: { id: string };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const projectId = parseInt(params.id);
  
  return (
    <Suspense fallback={<div>Loading project...</div>}>
      <ProjectServer projectId={projectId} />
    </Suspense>
  );
}

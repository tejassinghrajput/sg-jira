import { NextRequest } from 'next/server';
import { apiResponse } from '@/lib/api-response';
import { authenticateRequest } from '@/lib/auth-middleware';
import { projectOperations, moduleOperations, ticketOperations } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: { projectId: string } }
) {
  try {
    // Authenticate the request
    const user = await authenticateRequest(request);
    if (!user) {
      return createAuthErrorResponse();
    }

    const projectId = parseInt(params.projectId);
    const project = projectOperations.findById(projectId);

    if (!project) {
      return apiResponse(404, 'Project not found.', null, ['Project does not exist']);
    }

    // Get project modules
    const projectModules = moduleOperations.findByProjectId(projectId);
    
    // Get submodules for each module
    const modulesWithSubModules = projectModules.map(module => ({
      ...module,
      // subModules: subModules.filter(sm => sm.moduleId === module.id) // submodules are not needed
    }));

    // Get project tickets
    const projectTickets = ticketOperations.findByProjectId(projectId);

    const projectDetails = {
      ...project,
      modules: modulesWithSubModules,
      tickets: projectTickets
    };

    return apiResponse(200, 'Project details retrieved successfully.', projectDetails);

  } catch (error) {
    console.error(error);
    return apiResponse(500, 'Internal server error.', null, ['An unexpected error occurred']);
  }
}

function createAuthErrorResponse() {
  return apiResponse(401, 'Authentication required.', null, ['Invalid or missing token']);
}

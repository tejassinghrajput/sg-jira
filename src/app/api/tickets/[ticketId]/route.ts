import { NextRequest } from 'next/server';
import { apiResponse } from '@/lib/api-response';
import { ticketOperations } from '@/lib/db';
import { updateTicketStatusSchema, validateRequestBody } from '@/lib/validation';
import { getAuthenticatedUser } from '@/lib/auth-utils';
import { TicketStatus } from '@/lib/types';

interface Params {
  ticketId: string;
}

export async function PATCH(request: NextRequest, { params }: { params: Params }) {
  try {
    const user = await getAuthenticatedUser(request);
    if (!user) {
      return apiResponse(401, 'Authentication required', null, ['Invalid or missing token']);
    }

    // Check if user has permission to update ticket status
    if (!user.permissions.includes('ticket:update:status')) {
      return apiResponse(403, 'Access denied', null, ['Insufficient permissions']);
    }

    const { ticketId } = params;
    const id = parseInt(ticketId);

    if (isNaN(id)) {
      return apiResponse(400, 'Invalid ticket ID', null, ['Ticket ID must be a number']);
    }

    // Validate request body
    const validation = await validateRequestBody(request, updateTicketStatusSchema);
    if (!validation.success) {
      return apiResponse(400, 'Validation failed', null, validation.errors);
    }

    const { status } = validation.data;

    // Update ticket status
    const updatedTicket = ticketOperations.updateStatus(id, status);

    if (!updatedTicket) {
      return apiResponse(404, 'Ticket not found', null, ['Ticket does not exist']);
    }

    return apiResponse(200, 'Ticket status updated successfully', updatedTicket);

  } catch (error) {
    console.error('Error updating ticket status:', error);
    return apiResponse(500, 'Internal server error', null, ['An unexpected error occurred']);
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Params }) {
  try {
    const user = await getAuthenticatedUser(request);
    if (!user) {
      return apiResponse(401, 'Authentication required', null, ['Invalid or missing token']);
    }

    // Check if user has permission to delete tickets
    if (!user.permissions.includes('ticket:delete')) {
      return apiResponse(403, 'Access denied', null, ['Insufficient permissions']);
    }

    const { ticketId } = params;
    const id = parseInt(ticketId);

    if (isNaN(id)) {
      return apiResponse(400, 'Invalid ticket ID', null, ['Ticket ID must be a number']);
    }

    // Delete the ticket
    const deleted = ticketOperations.delete(id);

    if (!deleted) {
      return apiResponse(404, 'Ticket not found', null, ['Ticket does not exist']);
    }

    return apiResponse(200, 'Ticket deleted successfully', null);

  } catch (error) {
    console.error('Error deleting ticket:', error);
    return apiResponse(500, 'Internal server error', null, ['An unexpected error occurred']);
  }
}
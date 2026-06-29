import axios from "axios";
import {
  addComment,
  createTicket,
  deleteTicket,
  getTicketById,
  getTickets,
  updateTicketStatus,
  type TicketWithComments,
} from "@/lib/mock-api";
import { Comment, Ticket, TicketStatus } from "@/types";

// Axios instance giữ lại để đúng yêu cầu stack
export const axiosInstance = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// GET /tickets?search=
export async function fetchTickets(search?: string): Promise<Ticket[]> {
  return getTickets(search);
}

// GET /tickets/:id
export async function fetchTicketById(id: string): Promise<TicketWithComments> {
  return getTicketById(id);
}

// POST /tickets
export async function postTicket(data: {
  title: string;
  description: string;
}): Promise<Ticket> {
  return createTicket(data);
}

// PATCH /tickets/:id
export async function patchTicketStatus(data: {
  id: string;
  status: TicketStatus;
}): Promise<Ticket> {
  return updateTicketStatus(data.id, data.status);
}

// POST /tickets/:id/comments
export async function postComment(data: {
  ticketId: string;
  content: string;
}): Promise<Comment> {
  return addComment(data.ticketId, data.content);
}

// DELETE /tickets/:id
export async function removeTicket(id: string): Promise<void> {
  return deleteTicket(id);
}

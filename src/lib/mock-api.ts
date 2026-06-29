import { ApiError, Comment, Ticket, TicketStatus } from "@/types";

export type TicketWithComments = Ticket & {
  comments: Comment[];
};

// Giả lập độ trễ API
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Tạo lỗi có status để UI xử lý 404, 500
const createApiError = (message: string, status: number): ApiError => {
  const error = new Error(message) as ApiError;
  error.status = status;
  return error;
};

// Mock Comments
let comments: Comment[] = [
  {
    id: "cmt-001",
    ticketId: "tkt-001",
    content: "Please investigate this issue as soon as possible.",
    createdAt: "2026-06-28T08:30:00Z",
  },
  {
    id: "cmt-002",
    ticketId: "tkt-001",
    content: "The issue has been reproduced and is being fixed.",
    createdAt: "2026-06-28T09:00:00Z",
  },
];

// Mock Tickets
let tickets: Ticket[] = [
  {
    id: "tkt-001",
    title: "Users unable to login",
    description:
      "Several users cannot log into the system after resetting their passwords.",
    status: "Open",
    createdAt: "2026-06-28T08:00:00Z",
  },
  {
    id: "tkt-002",
    title: "Dashboard loading slowly",
    description: "Dashboard takes more than 10 seconds to load after login.",
    status: "In Progress",
    createdAt: "2026-06-27T13:30:00Z",
  },
  {
    id: "tkt-003",
    title: "Export report failed",
    description: "Monthly report export returns an unexpected server error.",
    status: "Done",
    createdAt: "2026-06-26T09:45:00Z",
  },
  {
    id: "tkt-004",
    title: "Email notification delay",
    description: "Notification emails are delivered several minutes late.",
    status: "Open",
    createdAt: "2026-06-25T11:20:00Z",
  },
  {
    id: "tkt-005",
    title: "Dark mode UI issue",
    description: "Some buttons are unreadable when Dark Mode is enabled.",
    status: "Done",
    createdAt: "2026-06-24T15:10:00Z",
  },
];

// Lấy danh sách ticket, có hỗ trợ search theo title
export async function getTickets(search = ""): Promise<Ticket[]> {
  await delay(400);

  if (!search.trim()) {
    return [...tickets];
  }

  return tickets.filter((ticket) =>
    ticket.title.toLowerCase().includes(search.toLowerCase()),
  );
}

// Lấy chi tiết ticket kèm comments
export async function getTicketById(id: string): Promise<TicketWithComments> {
  await delay(400);

  const ticket = tickets.find((ticket) => ticket.id === id);

  if (!ticket) {
    throw createApiError("Ticket not found", 404);
  }

  return {
    ...ticket,
    comments: comments.filter((comment) => comment.ticketId === id),
  };
}

// Tạo ticket mới
export async function createTicket(
  data: Pick<Ticket, "title" | "description">,
): Promise<Ticket> {
  await delay(600);

  const newTicket: Ticket = {
    id: crypto.randomUUID(),
    title: data.title,
    description: data.description,
    status: "Open",
    createdAt: new Date().toISOString(),
  };

  tickets = [newTicket, ...tickets];

  return newTicket;
}

// Cập nhật status ticket
export async function updateTicketStatus(
  id: string,
  status: TicketStatus,
): Promise<Ticket> {
  await delay(400);

  const ticket = tickets.find((ticket) => ticket.id === id);

  if (!ticket) {
    throw createApiError("Ticket not found", 404);
  }

  ticket.status = status;

  return ticket;
}

// Thêm comment vào ticket
export async function addComment(
  ticketId: string,
  content: string,
): Promise<Comment> {
  await delay(500);

  const ticket = tickets.find((ticket) => ticket.id === ticketId);

  if (!ticket) {
    throw createApiError("Ticket not found", 404);
  }

  const newComment: Comment = {
    id: crypto.randomUUID(),
    ticketId,
    content,
    createdAt: new Date().toISOString(),
  };

  comments = [...comments, newComment];

  return newComment;
}

// Xóa ticket và toàn bộ comments thuộc ticket đó
export async function deleteTicket(id: string): Promise<void> {
  await delay(400);

  const ticket = tickets.find((ticket) => ticket.id === id);

  if (!ticket) {
    throw createApiError("Ticket not found", 404);
  }

  tickets = tickets.filter((ticket) => ticket.id !== id);
  comments = comments.filter((comment) => comment.ticketId !== id);
}

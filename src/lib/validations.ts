import { z } from "zod";

// Login validation
export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Invalid email address."),

  password: z.string().min(6, "Password must be at least 6 characters."),
});

// Ticket status validation
export const ticketStatusSchema = z.enum(["Open", "In Progress", "Done"]);

// Create ticket validation
export const createTicketSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required.")
    .max(100, "Title must not exceed 100 characters."),

  description: z.string().trim().min(1, "Description is required."),
});

// Comment validation
export const commentSchema = z.object({
  content: z.string().trim().min(1, "Comment is required."),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type CreateTicketFormData = z.infer<typeof createTicketSchema>;
export type CommentFormData = z.infer<typeof commentSchema>;

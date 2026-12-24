import { z } from "zod";

// The rules a contact message must meet before it is sent. The database enforces the same limits.
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(255, "Email is too long.")
    .email("Please enter a valid email address."),
  subject: z.string().trim().min(1, "Please enter a subject.").max(150, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(1, "Please write a message.")
    .max(2000, "Message must be 2000 characters or fewer."),
});

export type ContactInput = z.infer<typeof contactSchema>;

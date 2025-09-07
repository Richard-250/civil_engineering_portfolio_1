import { RequestHandler } from "express";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  subject: z.string().min(2),
  message: z.string().min(10),
});

export const handleContact: RequestHandler = (req, res) => {
  const parse = schema.safeParse(req.body);
  if (!parse.success) {
    return res.status(400).json({ error: "Invalid data", issues: parse.error.flatten() });
  }
  const data = parse.data;
  // In a real app, forward to email/service or store securely.
  // For now, log to server output.
  console.log("CONTACT_MESSAGE", JSON.stringify({
    ...data,
    receivedAt: new Date().toISOString(),
    ip: req.ip,
  }));
  return res.json({ ok: true });
};

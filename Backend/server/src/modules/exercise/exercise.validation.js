import { z } from 'zod';

export const addSchema = z.object({
  date: z.iso.date(),
  type: z.string().trim().min(2).max(50),
  minutes: z.number().int().min(1).max(300),
});
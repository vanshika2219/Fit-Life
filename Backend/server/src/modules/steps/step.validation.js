import { z } from 'zod';

export const saveSchema = z.object({
  date: z.iso.date(),
  count: z.number().int().min(0).max(100000),
});
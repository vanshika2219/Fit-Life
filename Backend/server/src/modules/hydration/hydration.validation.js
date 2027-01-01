import { z } from 'zod';

export const addSchema = z.object({
  date: z.iso.date(),
  amountMl: z.number().int().min(1).max(2000),
});
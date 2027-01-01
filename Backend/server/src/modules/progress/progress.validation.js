import { z } from 'zod';

export const rangeSchema = z
  .object({ from: z.iso.date(), to: z.iso.date() })
  .refine((q) => {
    const days = (Date.parse(q.to) - Date.parse(q.from)) / 86400000;
    return days >= 0 && days < 31;
  }, 'Choose a range of up to 31 days');
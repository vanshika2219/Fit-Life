import { z } from 'zod';

export const updateSchema = z.object({
  name: z.string().trim().min(2).optional(),
  profile: z.object({
    age: z.number().int().min(18).max(100),
    sex: z.enum(['male', 'female']),
    heightCm: z.number().min(100).max(250),
    weightKg: z.number().min(30).max(300),
    activityLevel: z.enum(['low', 'moderate', 'high']),
    goal: z.enum(['lose', 'maintain', 'gain']),
  }).partial().optional(),
  goals: z.object({
    waterMl: z.number().min(500).max(5000),
    steps: z.number().int().min(1000).max(50000),
    exerciseMinutes: z.number().min(5).max(300),
  }).partial().optional(),
});
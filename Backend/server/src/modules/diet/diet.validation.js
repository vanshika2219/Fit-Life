import { z } from 'zod';

export const planSchema = z.object({
  dietType: z.enum(['veg', 'eggetarian', 'nonveg', 'vegan']),
  cuisine: z.string().trim().min(2).max(50),
  likes: z.string().max(200).default(''),
  dislikes: z.string().max(200).default(''),
  allergies: z.string().max(200).default(''),
    mealTimes: z.array(z.enum(['Breakfast', 'Mid-morning snack', 'Lunch', 'Evening snack', 'Dinner']))
    .min(2, 'Choose at least 2 meals').max(5),
});
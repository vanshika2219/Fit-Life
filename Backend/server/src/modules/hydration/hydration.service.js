import { Hydration } from './hydration.model.js';

export const addEntry = (userId, data) => Hydration.create({ ...data, user: userId });

export async function getDay(userId, date) {
  const entries = await Hydration.find({ user: userId, date });
  const totalMl = entries.reduce((sum, e) => sum + e.amountMl, 0);
  return { date, totalMl, entries };
}
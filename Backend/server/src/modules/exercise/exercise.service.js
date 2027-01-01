import { Exercise } from './exercise.model.js';

export const addEntry = (userId, data) => Exercise.create({ ...data, user: userId });

export async function getDay(userId, date) {
  const entries = await Exercise.find({ user: userId, date });
  const totalMinutes = entries.reduce((sum, e) => sum + e.minutes, 0);
  return { date, totalMinutes, entries };
}
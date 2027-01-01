import { Step } from './step.model.js';

export const saveDay = (userId, { date, count }) =>
  Step.findOneAndUpdate(
    { user: userId, date },
    { count },
    { upsert: true, returnDocument: 'after' }
  );

export async function getDay(userId, date) {
  const entry = await Step.findOne({ user: userId, date });
  return { date, count: entry?.count ?? 0 };
}
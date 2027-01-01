import { getUser } from '../users/user.service.js';
import { Hydration } from '../hydration/hydration.model.js';
import { Exercise } from '../exercise/exercise.model.js';
import { Step } from '../steps/step.model.js';

const compare = (actual, goal) => ({ actual, goal, percent: Math.round((actual / goal) * 100) });

const total = (records, date, field) =>
  records.filter((r) => r.date === date).reduce((sum, r) => sum + r[field], 0);

export async function getProgress(userId, { from, to }) {
  const filter = { user: userId, date: { $gte: from, $lte: to } };
  const [{ goals }, water, exercise, steps] = await Promise.all([
    getUser(userId),
    Hydration.find(filter),
    Exercise.find(filter),
    Step.find(filter),
  ]);

  const days = [];
  for (let t = Date.parse(from); t <= Date.parse(to); t += 86400000) {
    const date = new Date(t).toISOString().slice(0, 10);
    days.push({
      date,
      water: compare(total(water, date, 'amountMl'), goals.waterMl),
      exercise: compare(total(exercise, date, 'minutes'), goals.exerciseMinutes),
      steps: compare(total(steps, date, 'count'), goals.steps),
    });
  }
  return { days };
}
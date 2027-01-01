import { User } from './user.model.js';
import { ApiError } from '../../utils/ApiError.js';

const activity = {
  low: { steps: 6000, exerciseMinutes: 20 },
  moderate: { steps: 8000, exerciseMinutes: 30 },
  high: { steps: 10000, exerciseMinutes: 45 },
};

function calculateGoals({ weightKg, activityLevel }) {
  const water = Math.round((weightKg * 35) / 100) * 100;
  return { waterMl: Math.min(3500, Math.max(1500, water)), ...activity[activityLevel] };
}

export async function getUser(id) {
  const user = await User.findById(id);
  if (!user) throw new ApiError(404, 'User not found');
  return user;
}

export async function updateUser(id, { name, profile = {} }) {
  const user = await getUser(id);
  if (name) user.name = name;
  for (const [key, value] of Object.entries(profile)) user.set(`profile.${key}`, value);

  const { weightKg, activityLevel } = user.profile;
  if (weightKg && activityLevel) user.goals = calculateGoals({ weightKg, activityLevel });

  return user.save();
}
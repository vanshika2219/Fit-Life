const factors = { low: 1.2, moderate: 1.55, high: 1.725 };
const change = { lose: -300, maintain: 0, gain: 300 };

export function calculateCalories({ age, sex, heightCm, weightKg, activityLevel, goal }) {
  const resting = 10 * weightKg + 6.25 * heightCm - 5 * age + (sex === 'male' ? 5 : -161);
  const underweight = weightKg / (heightCm / 100) ** 2 < 18.5;
  const adjust = underweight && goal === 'lose' ? 0 : change[goal];
  const target = Math.max(resting, resting * factors[activityLevel] + adjust);
  return Math.round(target / 50) * 50;
}
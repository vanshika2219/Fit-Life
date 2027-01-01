export const types = {
  water: '💧 Time to drink water',
  walk: '🚶 Time for your walk',
  eat: '🍽️ Time to eat',
  exercise: '🏋️ Time to exercise',
};

export function loadReminders(email) {
  try {
    return JSON.parse(localStorage.getItem(`reminders:${email}`)) || [];
  } catch {
    return [];
  }
}

export function saveReminders(email, list) {
  localStorage.setItem(`reminders:${email}`, JSON.stringify(list));
}

export const timeNow = () => new Date().toTimeString().slice(0, 5);
export function loadHours(email) {
  try {
    return JSON.parse(localStorage.getItem(`hours:${email}`)) || { wake: '08:00', sleep: '22:00' };
  } catch {
    return { wake: '08:00', sleep: '22:00' };
  }
}

export const saveHours = (email, hours) =>
  localStorage.setItem(`hours:${email}`, JSON.stringify(hours));
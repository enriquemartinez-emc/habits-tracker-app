export function useFunFact(habit) {
  let pool = [];

  // Add facts by unit
  if (funFacts.units[habit.unit]) {
    pool = pool.concat(funFacts.units[habit.unit]);
  }

  // Add facts by name
  if (funFacts.names[habit.name]) {
    pool = pool.concat(funFacts.names[habit.name]);
  }

  // Add facts by frequency
  if (funFacts.frequency[habit.frequency]) {
    pool = pool.concat(funFacts.frequency[habit.frequency]);
  }

  // Pick random fact
  if (pool.length === 0) return "Stay motivated and keep going!";
  return pool[Math.floor(Math.random() * pool.length)];
}

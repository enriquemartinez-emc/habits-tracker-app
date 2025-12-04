import { getDB } from "~~/server/utils/db";

export default defineEventHandler(async () => {
  const db = await getDB();
  const habits = await db.all(
    "SELECT id, name, description, frequency, goal, unit FROM habits WHERE is_default = 1"
  );
  return habits;
});

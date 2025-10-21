import { getDB } from "~~/server/utils/db";

export default defineEventHandler(async (event) => {
  const user = getCookie(event, "user") || null;
  if (!user) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  const db = await getDB();
  const habits = await db.all(
    "SELECT * FROM habits WHERE user_id = ? ORDER BY created_at DESC",
    [user.id]
  );
  return habits;
});

import { getDB } from "~~/server/utils/db";

export default defineEventHandler(async (event) => {
  const session = await getUserSession(event);

  if (!session.user) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  const db = await getDB();
  const habits = await db.all(
    "SELECT * FROM habits WHERE user_id = ? ORDER BY created_at DESC",
    [session.user.id]
  );
  return habits;
});

import { getDB } from "~~/server/utils/db";

export default defineEventHandler(async (event) => {
  const { id } = getRouterParams(event);

  const session = await getUserSession(event);
  if (!session.user) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  const db = await getDB();

  // Remove link between user and habit
  await db.run("DELETE FROM user_habits WHERE habit_id = ? AND user_id = ?", [
    id,
    session.user.id,
  ]);

  // Cleanup: if habit is custom and no users are linked, delete it
  const habit = await db.get("SELECT is_default FROM habits WHERE id = ?", [
    id,
  ]);

  if (habit && habit.is_default === 0) {
    const linkCount = await db.get(
      "SELECT COUNT(*) as count FROM user_habits WHERE habit_id = ?",
      [id]
    );
    if (linkCount.count === 0) {
      await db.run("DELETE FROM habits WHERE id = ?", [id]);
    }
  }

  return { success: true };
});

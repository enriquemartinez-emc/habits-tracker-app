import { getDB } from "~~/server/utils/db";

export default defineEventHandler(async (event) => {
  const session = await getUserSession(event);
  if (!session.user) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  const db = await getDB();
  const habits = await db.all(
    `
    SELECT 
      h.id, 
      h.name, 
      h.description, 
      h.frequency, 
      h.goal, 
      h.unit, 
      h.is_default,
      uh.completed, 
      uh.created_at
    FROM user_habits uh
    JOIN habits h ON uh.habit_id = h.id
    WHERE uh.user_id = ?
    ORDER BY uh.created_at DESC
    `,
    [session.user.id]
  );

  return habits;
});

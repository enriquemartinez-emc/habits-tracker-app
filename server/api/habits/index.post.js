import { getDB } from "~~/server/utils/db";

export default defineEventHandler(async (event) => {
  const session = await getUserSession(event);
  if (!session.user) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  const body = await readBody(event);
  const db = await getDB();

  await db.run(
    "INSERT INTO habits (name, description, goal, unit, frequency, user_id) VALUES (?, ?, ?, ?, ?, ?)",
    [
      body.name,
      body.description,
      body.goal,
      body.unit,
      body.frequency,
      session.user.id,
    ]
  );
  return { success: true };
});

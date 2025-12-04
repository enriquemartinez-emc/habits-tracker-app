import { getDB } from "~~/server/utils/db";

export default defineEventHandler(async (event) => {
  const session = await getUserSession(event);
  if (!session.user) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  const body = await readBody(event);
  const db = await getDB();

  if (body.type === "preconfigured") {
    // Link existing preconfigured habit to user
    console.log("Body:", body);
    await db.run(
      "INSERT INTO user_habits (user_id, habit_id, completed) VALUES (?, ?, 0)",
      [session.user.id, body.habitId]
    );
  } else {
    // Insert new custom habit definition
    await db.run(
      "INSERT INTO habits (name, description, goal, unit, frequency, is_default) VALUES (?, ?, ?, ?, ?, 0)",
      [body.name, body.description, body.goal, body.unit, body.frequency]
    );
    const habitId = (await db.get("SELECT last_insert_rowid() as id")).id;

    // Link to user
    await db.run(
      "INSERT INTO user_habits (user_id, habit_id, completed) VALUES (?, ?, 0)",
      [session.user.id, habitId]
    );
  }

  return { success: true };
});

import { getDB } from "~~/server/utils/db";

export default defineEventHandler(async (event) => {
  const user = useState("user");
  if (!user.value) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  const body = await readBody(event);
  const db = await getDB();
  await db.run(
    "INSERT INTO habits (name, description, frequency, user_id) VALUES (?, ?, ?, ?)",
    [body.name, body.description, body.frequency, user.value.id]
  );
  return { success: true };
});

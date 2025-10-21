import { getDB } from "~~/server/utils/db";

export default defineEventHandler(async () => {
  const user = useState("user");
  if (!user.value) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  const db = await getDB();
  const habits = await db.all(
    "SELECT * FROM habits WHERE user_id = ? ORDER BY created_at DESC",
    [user.value.id]
  );
  return habits;
});

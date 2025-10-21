import { getDB } from "~~/server/utils/db";

export default defineEventHandler(async (event) => {
  const { id } = getRouterParams(event);
  const user = useState("user");
  if (!user.value)
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });

  const db = await getDB();

  await db.run(
    "UPDATE habits SET completed = NOT completed WHERE id = ? AND user_id = ?",
    [id, user.value.id]
  );

  return { success: true };
});

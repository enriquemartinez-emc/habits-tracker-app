import { getDB } from "~~/server/utils/db";

export default defineEventHandler(async (event) => {
  const { id } = getRouterParams(event);
  const session = await getUserSession(event);

  if (!session.user)
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });

  const db = await getDB();

  await db.run(
    "UPDATE habits SET completed = completed + 1 WHERE id = ? AND user_id = ?",
    [id, session.user.id]
  );

  return { success: true };
});

import { getDB } from "~~/server/utils/db";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const db = await getDB();

  const user = await db.get("SELECT * FROM users WHERE email = ?", [
    body.email,
  ]);

  if (!user) {
    throw createError({
      statusCode: 401,
      statusMessage: "Invalid credentials",
    });
  }

  const isVerified = await verifyPassword(user.password, body.password);

  if (!isVerified) {
    throw createError({
      statusCode: 401,
      statusMessage: "Invalid credentials",
    });
  }

  await setUserSession(event, {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  });

  return { success: true };
});

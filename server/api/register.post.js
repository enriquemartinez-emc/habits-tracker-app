import { getDB } from "~~/server/utils/db";
import bcrypt from "bcrypt";

export default defineEventHandler(async (event) => {
  const session = await getUserSession(event);
  if (!session.user) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  const body = await readBody(event);
  const { name, email, password } = body;

  const db = await getDB();
  const existing = await db.get("SELECT * FROM users WHERE email = ?", [email]);
  if (existing) {
    throw createError({
      statusCode: 409,
      statusMessage: "Email already registered",
    });
  }

  const hashed = await bcrypt.hash(password, 10);
  await db.run("INSERT INTO users (name, email, password) VALUES (?, ?, ?)", [
    name,
    email,
    hashed,
  ]);

  const user = await db.get("SELECT * FROM users WHERE email = ?", [email]);
  const { password: _, ...safeUser } = user;
  return { user: safeUser };
});

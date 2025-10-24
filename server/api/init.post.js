import { initDB } from "~~/server/utils/init-db";

export default defineEventHandler(async () => {
  try {
    const hashedPassword1 = await hashPassword("1234");
    const hashedPassword2 = await hashPassword("5678");
    await initDB(hashedPassword1, hashedPassword2);
    return { success: true, message: "Database initialized successfully." };
  } catch (error) {
    console.error("Error initializing DB:", error);
    throw createError({
      statusCode: 500,
      statusMessage: "Failed to initialize database.",
    });
  }
});

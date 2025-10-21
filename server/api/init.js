import { initDB } from "~~/server/utils/init-db";

export default defineEventHandler(async () => {
  try { 
    await initDB();
    return { success: true, message: "Database initialized successfully." };
  } catch (error) {
    console.error("Error initializing DB:", error);
    throw createError({
      statusCode: 500,
      statusMessage: "Failed to initialize database.",
    });
  }
});

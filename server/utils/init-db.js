import { getDB } from "./db";

export async function initDB(hashedPassword1, hashedPassword2) {
  console.log("Database tables creation initiated.");
  const db = await getDB();

  // Create tables (idempotent: IF NOT EXISTS)
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS habits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      frequency TEXT NOT NULL,
      goal INTEGER NOT NULL DEFAULT 1,
      unit TEXT NOT NULL DEFAULT 'times',
      completed INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      user_id INTEGER NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);

  const userCount = await db.get("SELECT COUNT(*) as count FROM users");

  if (userCount.count === 0) {
    try {
      await db.exec("BEGIN TRANSACTION");

      // Seed users
      const user1 = await db.run(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
        ["Diego", "diego@example.com", hashedPassword1]
      );

      const user2 = await db.run(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
        ["Lautaro", "lautaro@example.com", hashedPassword2]
      );

      // Seed habits
      await db.run(
        "INSERT INTO habits (name, description, goal, unit, frequency, completed, user_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [
          "Morning Run",
          "Run 5km every morning",
          5,
          "kms",
          "Daily",
          0,
          user1.lastID,
        ]
      );

      await db.run(
        "INSERT INTO habits (name, description, goal, unit, frequency, completed, user_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [
          "Read Book",
          "Read 30 pages of a book",
          30,
          "pages",
          "Daily",
          1,
          user1.lastID,
        ]
      );

      await db.run(
        "INSERT INTO habits (name, description, goal, unit, frequency, completed, user_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [
          "Meditation",
          "Meditate 5 minutes a day in the morning",
          5,
          "minutes",
          "Weekly",
          0,
          user2.lastID,
        ]
      );

      await db.exec("COMMIT");
      console.log("Database seeded with initial data.");
    } catch (error) {
      await db.exec("ROLLBACK");
      console.error("Transaction failed:", error);
    }
  }

  console.log("Database tables created or verified.");
}

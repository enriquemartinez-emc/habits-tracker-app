import { getDB } from "./db";

export async function initDB(hashedPassword1, hashedPassword2) {
  console.log("Database tables creation initiated.");
  const db = await getDB();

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
      unit TEXT NOT NULL DEFAULT 'veces',
      is_default INTEGER NOT NULL DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS user_habits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      habit_id INTEGER NOT NULL,
      completed INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (habit_id) REFERENCES habits(id) ON DELETE CASCADE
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

      // Seed preconfigured habits (global, is_default=1) in Spanish
      const runHabit = await db.run(
        "INSERT INTO habits (name, description, frequency, goal, unit, is_default) VALUES (?, ?, ?, ?, ?, 1)",
        ["Correr por la mañana", "Correr 5 km cada mañana", "diario", 5, "kms"]
      );
      const readHabit = await db.run(
        "INSERT INTO habits (name, description, frequency, goal, unit, is_default) VALUES (?, ?, ?, ?, ?, 1)",
        [
          "Leer un libro",
          "Leer 30 páginas de un libro",
          "diario",
          30,
          "páginas",
        ]
      );
      const meditateHabit = await db.run(
        "INSERT INTO habits (name, description, frequency, goal, unit, is_default) VALUES (?, ?, ?, ?, ?, 1)",
        ["Meditación", "Meditar 5 minutos cada mañana", "semanal", 5, "minutos"]
      );

      const hydrateHabit = await db.run(
        "INSERT INTO habits (name, description, frequency, goal, unit, is_default) VALUES (?, ?, ?, ?, ?, 1)",
        ["Beber agua", "Hidratarse diariamente", "diario", 5, "litros"]
      );

      // Link some habits to users (user_habits)
      await db.run(
        "INSERT INTO user_habits (user_id, habit_id, completed) VALUES (?, ?, ?)",
        [user1.lastID, runHabit.lastID, 0]
      );
      await db.run(
        "INSERT INTO user_habits (user_id, habit_id, completed) VALUES (?, ?, ?)",
        [user1.lastID, readHabit.lastID, 0]
      );
      await db.run(
        "INSERT INTO user_habits (user_id, habit_id, completed) VALUES (?, ?, ?)",
        [user1.lastID, hydrateHabit.lastID, 0]
      );
      await db.run(
        "INSERT INTO user_habits (user_id, habit_id, completed) VALUES (?, ?, ?)",
        [user2.lastID, meditateHabit.lastID, 0]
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

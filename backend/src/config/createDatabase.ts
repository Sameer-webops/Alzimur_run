

import { Client } from "pg";

export const createDatabaseIfNotExists = async () => {
  const client = new Client({
    host: "127.0.0.1",
    port: 5432,
    user: "postgres",
    password: "SAme10@@", // 🔴 change this
    database: "postgres", // connect to default DB
  });

  const dbName = "alzimer_db";

  try {
    await client.connect();

    const res = await client.query(
      `SELECT 1 FROM pg_database WHERE datname='${dbName}'`
    );

    if (res.rowCount === 0) {
      console.log("📦 Creating database...");
      await client.query(`CREATE DATABASE ${dbName}`);
      console.log("✅ Database created");
    } else {
      console.log("✅ Database already exists");
    }
  } catch (err) {
    console.error("Error while creating/checking database:", err);
    throw err;
  } finally {
    try {
      await client.end();
    } catch (e) {
      // ignore close errors
    }
  }
};
import pool from "../config/db.js";

export const checkDatabaseHealth = async () => {
  const result = await pool.query("SELECT NOW()");

  return result.rows[0];
};
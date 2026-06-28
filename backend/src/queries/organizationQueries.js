import pool from "../config/db.js";

export const createOrganizationQuery = async (name) => {
  const result = await pool.query(
    `
      INSERT INTO organizations (name)
      VALUES ($1)
      RETURNING *
      `,
    [name],
  );

  return result.rows[0];
};

export const getOrganizationsQuery = async () => {
  const result = await pool.query(`
      SELECT
        id,
        name,
        created_at
      FROM organizations
      ORDER BY created_at DESC
    `);

  return result.rows;
};

export const getPublicOrganizationsQuery = async () => {
  const result = await pool.query(`
    SELECT id, name
    FROM organizations
    ORDER BY name
  `);

  return result.rows;
};

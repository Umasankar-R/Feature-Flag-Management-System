import pool from "../config/db.js";

export const findOrganizationById = async (organizationId) => {
  const result = await pool.query(
    `
      SELECT *
      FROM organizations
      WHERE id = $1
      `,
    [organizationId],
  );

  return result.rows[0];
};

export const findUserByEmail = async (email) => {
  const result = await pool.query(
    `
      SELECT *
      FROM users
      WHERE email = $1
      `,
    [email],
  );

  return result.rows[0];
};

export const createUserQuery = async ({
  organizationId,
  name,
  email,
  passwordHash,
}) => {
  const result = await pool.query(
    `
      INSERT INTO users (
        organization_id,
        name,
        email,
        password_hash
      )
      VALUES (
        $1,
        $2,
        $3,
        $4
      )
      RETURNING
        id,
        organization_id,
        name,
        email,
        role,
        created_at
      `,
    [organizationId, name, email, passwordHash],
  );

  return result.rows[0];
};

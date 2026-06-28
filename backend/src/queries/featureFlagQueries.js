import pool from "../config/db.js";

export const createFeatureFlagQuery = async ({ organizationId, name }) => {
  const result = await pool.query(
    `
    INSERT INTO feature_flags
    (
        organization_id,
        name
    )
    VALUES
    ($1,$2)

    RETURNING *
    `,
    [organizationId, name],
  );

  return result.rows[0];
};

export const getFeatureFlagsQuery = async (organizationId) => {
  const result = await pool.query(
    `
    SELECT *
    FROM feature_flags
    WHERE organization_id=$1
    ORDER BY created_at DESC
    `,
    [organizationId],
  );

  return result.rows;
};

export const findFeatureFlagById = async (id) => {
  const result = await pool.query(
    `
    SELECT *
    FROM feature_flags
    WHERE id=$1
    `,
    [id],
  );

  return result.rows[0];
};

export const toggleFeatureFlagQuery = async (id, enabled) => {
  const result = await pool.query(
    `
    UPDATE feature_flags
    SET enabled=$1
    WHERE id=$2

    RETURNING *
    `,
    [enabled, id],
  );

  return result.rows[0];
};

export const deleteFeatureFlagQuery = async (id) => {
  await pool.query(
    `
    DELETE FROM feature_flags
    WHERE id=$1
    `,
    [id],
  );
};

export const findFeatureFlagByName = async (organizationId, name) => {
  const result = await pool.query(
    `
    SELECT *
    FROM feature_flags

    WHERE organization_id=$1

    AND name=$2
    `,
    [organizationId, name],
  );

  return result.rows[0];
};

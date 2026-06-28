import { checkDatabaseHealth } from "../queries/healthQueries.js";

export const getHealthStatus = async () => {
  const dbResult = await checkDatabaseHealth();

  return {
    success: true,
    database: "connected",
    timestamp: dbResult.now,
  };
};
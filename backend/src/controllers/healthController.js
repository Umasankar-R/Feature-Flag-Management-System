import { getHealthStatus } from "../services/healthService.js";

export const healthCheck = async (req, res) => {
  try {
    const result = await getHealthStatus();

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
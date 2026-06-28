import { AppError } from "../utils/AppError.js";

import {
  createFeatureFlagQuery,
  getFeatureFlagsQuery,
  findFeatureFlagById,
  toggleFeatureFlagQuery,
  deleteFeatureFlagQuery,
  findFeatureFlagByName,
} from "../queries/featureFlagQueries.js";

export const createFeatureFlag = async (organizationId, name) => {
  if (!name?.trim()) throw new AppError("Feature name required", 400);

  const existing = await findFeatureFlagByName(organizationId, name);

  if (existing) throw new AppError("Feature already exists", 409);

  return await createFeatureFlagQuery({
    organizationId,
    name,
  });
};

export const getFeatureFlags = async (organizationId) => {
  return await getFeatureFlagsQuery(organizationId);
};

export const toggleFeatureFlag = async (organizationId, id) => {
  const feature = await findFeatureFlagById(id);

  if (!feature) throw new AppError("Feature not found", 404);

  // MULTI TENANT SECURITY

  if (feature.organization_id !== organizationId) {
    throw new AppError("Forbidden", 403);
  }

  return await toggleFeatureFlagQuery(id, !feature.enabled);
};

export const deleteFeatureFlag = async (organizationId, id) => {
  const feature = await findFeatureFlagById(id);

  if (!feature) throw new AppError("Feature not found", 404);

  if (feature.organization_id !== organizationId) {
    throw new AppError("Forbidden", 403);
  }

  await deleteFeatureFlagQuery(id);
};

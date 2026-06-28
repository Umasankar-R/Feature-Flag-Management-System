import { createOrganizationQuery } from "../queries/organizationQueries.js";
import { getOrganizationsQuery } from "../queries/organizationQueries.js";
import { AppError } from "../utils/AppError.js";
import { getPublicOrganizationsQuery } from "../queries/organizationQueries.js";

export const createOrganization = async (name) => {
  try {
    return await createOrganizationQuery(name);
  } catch (error) {
    if (error.code === "23505") {
      throw new AppError("Organization already exists", 409);
    }

    throw error;
  }
};

export const getOrganizations = async () => {
  const organizations = await getOrganizationsQuery();

  return organizations;
};

export const getPublicOrganizations = async () => {
  return await getPublicOrganizationsQuery();
};

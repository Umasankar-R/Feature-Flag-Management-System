import { createOrganization } from "../services/organizationService.js";
import { getOrganizations, getPublicOrganizations } from "../services/organizationService.js";

export const createOrganizationHandler = async (req, res) => {
  try {
    const { name } = req.body;

    const organization = await createOrganization(name);

    return res.status(201).json({
      success: true,
      data: organization,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getOrganizationsHandler = async (req, res, next) => {
  try {
    const organizations = await getOrganizations();

    return res.status(200).json({
      success: true,
      count: organizations.length,
      data: organizations,
    });
  } catch (error) {
    next(error);
  }
};

export const getPublicOrganizationsHandler = async (req, res, next) => {
  try {
    const organizations = await getPublicOrganizations();

    res.json({
      success: true,
      data: organizations,
    });
  } catch (err) {
    next(err);
  }
};

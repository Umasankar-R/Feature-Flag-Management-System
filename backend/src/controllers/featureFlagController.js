import * as featureFlagService from "../services/featureFlagService.js";

export const createFeatureFlag = async (req, res, next) => {
  try {
    const feature = await featureFlagService.createFeatureFlag(
      req.user.organizationId,
      req.body.name,
    );  

    res.status(201).json({
      success: true,
      data: feature,
    });
  } catch (err) {
    next(err);
  }
};

export const getFeatureFlags = async (req, res, next) => {
  try {
    const data = await featureFlagService.getFeatureFlags(
      req.user.organizationId,
    );

    res.json({
      success: true,
      count: data.length,
      data,
    });
  } catch (err) {
    next(err);
  }
};

export const toggleFeatureFlag = async (req, res, next) => {
  try {
    const data = await featureFlagService.toggleFeatureFlag(
      req.user.organizationId,
      req.params.id,
    );

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteFeatureFlag = async (req, res, next) => {
  try {
    await featureFlagService.deleteFeatureFlag(
      req.user.organizationId,
      req.params.id,
    );

    res.json({
      success: true,
      message: "Feature deleted",
    });
  } catch (err) {
    next(err);
  }
};

import { Router } from "express";

import { authenticate } from "../middleware/authMiddleware.js";

import { authorizeRoles } from "../middleware/authorizeRoles.js";

import { ROLES } from "../constants/roles.js";

import * as controller from "../controllers/featureFlagController.js";

const router = Router();

router.use(authenticate);

router.use(authorizeRoles(ROLES.ORG_ADMIN));

router.post("/", controller.createFeatureFlag);

router.get("/", controller.getFeatureFlags);

router.patch("/:id/toggle", controller.toggleFeatureFlag);

router.delete("/:id", controller.deleteFeatureFlag);

export default router;

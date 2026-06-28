import { Router } from "express";
import { getOrganizationsHandler, getPublicOrganizationsHandler } from "../controllers/organizationController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/authorizeRoles.js";
import { ROLES } from "../constants/roles.js";

import { createOrganizationHandler } from "../controllers/organizationController.js";

const router = Router();

router.post(
  "/",

  authenticate,

  authorizeRoles(ROLES.SUPER_ADMIN),

  createOrganizationHandler,
);

router.get(
  "/",

  authenticate,

  authorizeRoles(ROLES.SUPER_ADMIN),

  getOrganizationsHandler,
);

router.get("/public", getPublicOrganizationsHandler);
export default router;

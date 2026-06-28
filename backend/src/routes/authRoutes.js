import { Router } from "express";
import { superAdminLogin } from "../controllers/authController.js";
import { signup, login } from "../controllers/authController.js";

const router = Router();

router.post("/super-admin/login", superAdminLogin);
router.post("/signup", signup);
router.post("/super-admin/login", superAdminLogin);
router.post("/login", login);

export default router;

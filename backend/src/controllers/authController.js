import { loginSuperAdmin } from "../services/authService.js";
import {
  signupOrganizationAdmin,
  loginOrganizationAdmin,
} from "../services/authService.js";

export const superAdminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await loginSuperAdmin(email, password);

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};

export const signup = async (req, res, next) => {
  try {
    const user = await signupOrganizationAdmin(req.body);

    return res.status(201).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const result = await loginOrganizationAdmin(email, password);

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

import bcrypt from "bcrypt";
import { AppError } from "../utils/AppError.js";
import { generateToken } from "../utils/jwt.js";
import { ROLES } from "../constants/roles.js";
import {
  findOrganizationById,
  findUserByEmail,
  createUserQuery,
} from "../queries/userQueries.js";

export const loginSuperAdmin = async (email, password) => {
  const adminEmail = process.env.SUPER_ADMIN_EMAIL;

  const adminPasswordHash = process.env.SUPER_ADMIN_PASSWORD_HASH;

  if (email !== adminEmail) {
    throw new Error("Invalid credentials");
  }

  const isPasswordValid = await bcrypt.compare(password, adminPasswordHash);

  if (!isPasswordValid) {
    throw new Error("Invalid credentials");
  }

  const token = generateToken({
    role: "SUPER_ADMIN",
  });

  return {
    token,
    user: {
      role: ROLES.SUPER_ADMIN,
    },
  };
};

export const signupOrganizationAdmin = async ({
  organizationId,
  name,
  email,
  password,
}) => {
  if (!organizationId) throw new AppError("Organization is required", 400);

  if (!name?.trim()) throw new AppError("Name is required", 400);

  if (!email?.trim()) throw new AppError("Email is required", 400);

  if (!password?.trim()) throw new AppError("Password is required", 400);

  const organization = await findOrganizationById(organizationId);

  if (!organization) throw new AppError("Organization not found", 404);

  const existingUser = await findUserByEmail(email);

  if (existingUser) throw new AppError("Email already exists", 409);

  const passwordHash = await bcrypt.hash(password, 10);

  return await createUserQuery({
    organizationId,
    name,
    email,
    passwordHash,
  });
};

export const loginOrganizationAdmin = async (email, password) => {
  const user = await findUserByEmail(email);

  if (!user) throw new AppError("Invalid credentials", 401);

  const isPasswordCorrect = await bcrypt.compare(password, user.password_hash);

  if (!isPasswordCorrect) throw new AppError("Invalid credentials", 401);

  const token = generateToken({
    id: user.id,
    organizationId: user.organization_id,
    role: user.role,
  });

  return {
    token,
    user: {
      id: user.id,
      organizationId: user.organization_id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

import { Role } from "@prisma/client";
import { AppError } from "../../utils/AppError.js";

export const validateRegister = ({ name, email, password, role }) => {
  if (!name) throw new AppError(400, "Name required");
  if (!email) throw new AppError(400, "Email required");
  if (!password) throw new AppError(400, "Password required");
  if (role && !Object.values(Role).includes(role)) {
    throw new AppError(400, "Invalid role");
  }
};

export const validateLogin = ({ email, password }) => {
  if (!email) throw new AppError(400, "Email required");
  if (!password) throw new AppError(400, "Password required");
};

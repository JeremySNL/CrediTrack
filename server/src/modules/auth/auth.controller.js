import { validateRegister, validateLogin } from "./auth.schema.js";
import { registerUser, loginUser } from "./auth.service.js";

export const register = async (req, res) => {
  validateRegister(req.body);
  const user = await registerUser(req.body);
  res.status(201).json(user);
};

export const login = async (req, res) => {
  validateLogin(req.body);
  const token = await loginUser(req.body);
  res.json({ token });
};

export const getMe = (req, res) => {
  res.json(req.user);
};

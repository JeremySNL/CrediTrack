import { AppError } from "../../utils/AppError.js";

const isFilled = (value) => typeof value === "string" && value.trim() !== "";

export const validateId = (id) => {
  if (!/^\d+$/.test(id) || Number(id) < 1) {
    throw new AppError(400, "Invalid id");
  }

  return Number(id);
};

export const validateClient = ({ name, nationalId, phone, address } = {}) => {
  if (!isFilled(name)) throw new AppError(400, "Name required");
  if (!isFilled(nationalId)) throw new AppError(400, "National ID required");
  if (!isFilled(phone)) throw new AppError(400, "Phone required");
  if (!isFilled(address)) throw new AppError(400, "Address required");
};

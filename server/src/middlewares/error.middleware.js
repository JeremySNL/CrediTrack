import { AppError } from "../utils/AppError.js";

const errorMiddleware = (err, req, res, next) => {
  if (err instanceof AppError) {
    return res.status(err.status).json({ error: err.message });
  }

  console.error("Unexpected error:\n", err);
  res.status(500).json({ error: "Internal server error" });
};

export default errorMiddleware;

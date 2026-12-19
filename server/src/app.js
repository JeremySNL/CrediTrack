import express from "express";
import authRoutes from "./modules/auth/auth.routes.js";
import clientsRoutes from "./modules/clients/clients.routes.js";
import loggerMiddleware from "./middlewares/logger.middleware.js";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();

app.use(express.json());
app.use(loggerMiddleware);

// Modular routes
app.use("/auth", authRoutes);
app.use("/clients", clientsRoutes);

// Must be registered last
app.use(errorMiddleware);

export default app;

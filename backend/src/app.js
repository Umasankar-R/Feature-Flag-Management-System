import express from "express";
import cors from "cors";

import healthRoutes from "./routes/healthRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import protectedRoutes from "./routes/protectedRoutes.js";
import organizationRoutes from "./routes/organizationRoutes.js";
import { errorHandler } from "./middleware/errorMiddleware.js";
import featureFlagRoutes from "./routes/featureFlagRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(errorHandler);

app.use("/health", healthRoutes);
app.use("/auth", authRoutes);
app.use("/protected", protectedRoutes);
app.use("/organizations", organizationRoutes);
app.use("/feature-flags", featureFlagRoutes);

export default app;

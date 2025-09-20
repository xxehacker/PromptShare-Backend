import express from "express";
import authRouter from "./auth/routes/user.routes.js";
import { authenticateToken } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.use("/auth", authRouter);

export default router;

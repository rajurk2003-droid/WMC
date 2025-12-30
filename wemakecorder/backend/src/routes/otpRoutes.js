import express from "express";
import { sendEmail } from "../controllers/otpController.js";

const router = express.Router();

router.post("/login/otp", sendEmail);

export default router;

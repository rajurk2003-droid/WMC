import dotenv from "dotenv";
import cors from "cors";
import express from "express";
import otpRoutes from "./routes/otpRoutes.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/auth", otpRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "API is running 🚀",
  });
});

export default app;

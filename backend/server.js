import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import qrRoutes from "./routes/qrRoutes.js";

dotenv.config();

const app = express();

// ✅ Must come BEFORE routes
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/qr", qrRoutes);

const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error(err));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

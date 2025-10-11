// backend/routes/qrRoutes.js
import express from "express";
import Table from "../models/Table.js";
import { generateToken, verifyToken } from "../utils/tokenUtils.js";

const router = express.Router();

//  Generate QR
router.post("/generate", async (req, res) => {
  const { tableNumber } = req.body;
  if (!tableNumber)
    return res.status(400).json({ message: "Table number required" });

  try {
    // Generate unique JWT token
    const token = generateToken(tableNumber);
    const qrData = `rajdhani://table?num=${tableNumber}&token=${token}`;

    // Save table + token in DB
    const table = await Table.findOneAndUpdate(
      { tableNumber },
      { qrToken: token },
      { upsert: true, new: true }
    );

    res.json({
      message: "QR generated successfully",
      table: table.tableNumber,
      qrData,
    });
  } catch (error) {
    console.error("QR generation failed:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// 🟡 Validate QR from scanner
router.post("/validate", async (req, res) => {
  const { tableNumber, token } = req.body;
  if (!tableNumber || !token)
    return res.status(400).json({ valid: false, message: "Missing data" });

  try {
    const table = await Table.findOne({ tableNumber });

    if (!table)
      return res.status(404).json({ valid: false, message: "Table not found" });

    const isValid = verifyToken(tableNumber, token);

    if (!isValid || table.qrToken !== token) {
      return res.status(401).json({ valid: false, message: "Invalid QR" });
    }

    res.json({ valid: true, message: "Valid QR" });
  } catch (error) {
    console.error("Validation error:", error);
    res.status(500).json({ valid: false, message: "Server error" });
  }
});

// 🟣 Verify via URL query params (for direct scanning)
router.get("/verify", async (req, res) => {
  const { table, token } = req.query;

  if (!table || !token)
    return res.status(400).json({ valid: false, message: "Missing data" });

  try {
    const tableDoc = await Table.findOne({ tableNumber: table });

    if (!tableDoc)
      return res.status(404).json({ valid: false, message: "Table not found" });

    const isValid = verifyToken(table, token);

    if (!isValid || tableDoc.qrToken !== token)
      return res.status(401).json({ valid: false, message: "Invalid token" });

    res.json({ valid: true, tableNumber: table });
  } catch (error) {
    console.error(error);
    res.status(500).json({ valid: false, message: "Server error" });
  }
});

export default router;

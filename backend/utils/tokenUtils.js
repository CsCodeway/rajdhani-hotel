// backend/utils/tokenUtils.js
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const SECRET_KEY = process.env.SECRET_KEY || "rajdhani_secret_key";

// Generate token with 30-day expiry
export const generateToken = (tableNumber) => {
  return jwt.sign({ tableNumber }, SECRET_KEY, { expiresIn: "30d" });
};

// Verify token and match table number
export const verifyToken = (tableNumber, token) => {
  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    return decoded.tableNumber === tableNumber;
  } catch (error) {
    console.error("Token verification failed:", error.message);
    return false;
  }
};

import mongoose from "mongoose";

const tableSchema = new mongoose.Schema({
  tableNumber: { type: String, required: true, unique: true },
  qrToken: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Table", tableSchema);

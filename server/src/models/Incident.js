import mongoose from "mongoose";

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [120, "Title cannot exceed 120 characters"],
    },
    service: {
      type: String,
      required: [true, "Service is required"],
      trim: true,
    },
    description: { type: String, trim: true, default: "" },
    severity: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Medium",
    },
    status: {
      type: String,
      enum: ["Open", "Investigating", "Resolved"],
      default: "Open",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Incident", incidentSchema);
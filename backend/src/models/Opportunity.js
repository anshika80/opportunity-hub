import mongoose from "mongoose";

export const OPPORTUNITY_TYPES = [
  "internship",
  "scholarship",
  "hackathon",
  "research",
  "job",
];

const opportunitySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [120, "Title cannot exceed 120 characters"],
    },
    organization: {
      type: String,
      required: [true, "Organization is required"],
      trim: true,
      maxlength: [120, "Organization cannot exceed 120 characters"],
    },
    type: {
      type: String,
      required: [true, "Type is required"],
      enum: {
        values: OPPORTUNITY_TYPES,
        message: "Type must be one of: " + OPPORTUNITY_TYPES.join(", "),
      },
    },
    category: {
      type: String,
      trim: true,
      maxlength: [60, "Category cannot exceed 60 characters"],
    },
    location: {
      type: String,
      trim: true,
      default: "Remote",
      maxlength: [100, "Location cannot exceed 100 characters"],
    },
    deadline: {
      type: Date,
      required: [true, "Deadline is required"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: [5000, "Description cannot exceed 5000 characters"],
    },
    applyLink: {
      type: String,
      trim: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

const Opportunity = mongoose.model("Opportunity", opportunitySchema);

export default Opportunity;
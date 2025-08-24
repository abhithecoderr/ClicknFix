import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
  },

  issueType: {
    type: String,
    enum: [
      "Garbage Dump",
      "Pothole",
      "Clogged drain",
      "Water Logging",
      "Street Light Out",
    ],
    required: true,
  },

  imageUrl: {
    type: String,
    required: true,
  },

  location: {
    type: String,
    required: true,
    trim: true,
  },

  address: {
    state: { type: String, required: true },
    town: { type: String, required: true },
    pincode: { type: String, required: true },
  },
  // Reference to Town document (important for linking)
  townRef: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Town",
    required: true, // Ensures every complaint belongs to a town
  },

  status: {
    type: String,
    enum: ["Reported", "In Progress", "Resolved", "Rejected"],
    default: "Reported",
  },

  upvotes: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Index for geospatial queries
complaintSchema.index({ coordinates: "2dsphere" });

// Optional: Index for filtering by town, status, issueType

complaintSchema.index({ townRef: 1, status: 1 });
complaintSchema.index({ issueType: 1, status: 1 });

const Complaint = mongoose.model("Complaint", complaintSchema);

export default Complaint;

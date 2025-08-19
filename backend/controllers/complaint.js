import Complaint from "../models/complaint.js";

export const getComplaints = async (req, res) => {
  const complaints = await Complaint.find().sort({ createdAt: -1 });
  res.json(complaints);
};

export const postComplaints = async (req, res) => {
  const { title, description, location, imageUrl } = req.body;

  if (!imageUrl) {
    return res.status(400).json({ message: "Image is required" });
  }

  try {
    const complaint = new Complaint({
      title,
      description,
      imageUrl,
      location,
    });

    const savedComplaint = await complaint.save();

    res.status(201).json(savedComplaint);
  } catch (error) {
    console.error("Upload or save error:", error);
    res.status(500).json({
      message: "Failed to upload image or save complaint",
      error: error.message,
    });
  }
};

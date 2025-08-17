import Complaint from "../models/complaint.js";

export const getComplaints = async (req, res) => {
  const complaints = await Complaint.find().sort({ createdAt: -1 });
  res.json(complaints);
};

export const postComplaints = async (req, res) => {
  const { title, description, location, imageUrl } = req.body;
  const complaint = new Complaint({ title, description, location, imageUrl });

  const saved = await complaint.save();
  res.status(201).json(saved);
};

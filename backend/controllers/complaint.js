import Complaint from "../models/complaint.js";
import Town from "../models/town.js";
import slugify from "slugify";

export const getComplaints = async (req, res) => {
  const complaints = await Complaint.find().sort({ createdAt: -1 });
  res.json(complaints);
};

export const getComplaintById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: "Invalid ID format" });
    }

    const complaint = await Complaint.findById(id);
    if (!complaint) {
      return res.status(404).json({ error: "Complaint not found" });
    }

    res.json(complaint);
    
  } catch (err) {
    console.error("Error fetching complaint:", err);
    res.status(500).json({ error: "Server error" });
  }
};

export const postComplaints = async (req, res) => {
  const {
    title,
    description,
    issueType,
    imageUrl,
    location,
    address: { state, town, pincode },
  } = req.body;

  try {
    // Step 1: Find or Create Town
    let townDoc = await Town.findOne({ name: town, state, pincode });

    if (!townDoc) {
      const slug = slugify(`${town}-${state}-${pincode}`, {
        lower: true,
        strict: true,
      });
      townDoc = new Town({
        name: town,
        slug,
        state,
        pincode,
        totalComplaints: 0,
        resolvedComplaints: 0,
        unresolvedComplaints: 0,
        issueStats: {
          "Garbage Dump": 0,
          "Clogged Drain": 0,
          "Broken Road": 0,
          "Water Logging": 0,
          "Illegal Construction": 0,
          "Street Light Out": 0,
          Other: 0,
        },
      });
      await townDoc.save();
    }
    const complaint = new Complaint({
      title,
      description,
      issueType,
      imageUrl,
      location,
      address: { state, town, pincode },
      townRef: townDoc._id,
    });

    const savedComplaint = await complaint.save();

    // Update Town Stats
    townDoc.totalComplaints += 1;
    townDoc.unresolvedComplaints += 1;
    townDoc.issueStats[issueType] = (townDoc.issueStats[issueType] || 0) + 1;
    await townDoc.save();

    res.status(201).json(savedComplaint);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

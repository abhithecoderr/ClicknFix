import Town from "../models/town.js";
import Complaint from "../models/complaint.js";

export const getTownById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: "Invalid ID format" });
    }

    const town = await Town.findById(id);
    if (!town) {
      return res.status(404).json({ error: "Complaint not found" });
    }

    const complaints = await Complaint.find({ townRef: id })
      .sort({ createdAt: -1 })
      .select(
        "title description issueType imageUrl location status upvotes createdAt address.town"
      );

    res.json({ town, complaints });
    
  } catch (err) {
    console.error("Error fetching complaint:", err);
    res.status(500).json({ error: "Server error" });
  }
};

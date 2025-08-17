import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema({
  title:{type: String, required: true},
  description: String,
  location: {type: String, required: true},
  imageUrl: String,
  createdAt: {type: Date, default: Date.now}
})

const Complaint = mongoose.model('Complaint', complaintSchema)

export default Complaint;
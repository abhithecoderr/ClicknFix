// models/Town.js
import mongoose from "mongoose";

const townSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    index: true,
    immutable: true 
  },
  slug: {
    type: String,
    required: true,
    lowercase: true,
    unique: true,
    index: true,
    immutable: true
  },
  state: {
    type: String,
    required: true,
    trim: true
  },
  pincode: {
    type: String,
    required: true,
    match: [/^\d{6}$|^[A-Za-z]\d[A-Za-z] ?\d[A-Za-z]\d$/, 'Invalid pincode format'],
    index: true
  },
  coverImageUrl: {
    type: String
  },
  
  totalComplaints: {
    type: Number,
    default: 0
  },
  resolvedComplaints: {
    type: Number,
    default: 0
  },
  unresolvedComplaints: {
    type: Number,
    default: 0
  },
  
  issueStats: {
    "Garbage Dump": { type: Number, default: 0 },
    "Clogged Drain": { type: Number, default: 0 },
    "Pothole": { type: Number, default: 0 },
    "Water Logging": { type: Number, default: 0 },
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

townSchema.index({ slug: 1 }); 

const Town = mongoose.model('Town', townSchema);

export default Town;
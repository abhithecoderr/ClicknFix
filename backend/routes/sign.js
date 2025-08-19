import { Router } from "express";
import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const signRouter = Router();

signRouter.get("/sign", (req, res) => {
  try {
    const timestamp = Math.round(Date.now() / 1000);
    const paramsToSign = { timestamp }; // Minimal

    const signature = cloudinary.utils.api_sign_request(
      paramsToSign,
      process.env.CLOUDINARY_API_SECRET
    );

    res.json({
      signature,
      timestamp,
      apiKey: process.env.CLOUDINARY_API_KEY,
      cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    });
  } catch (error) {
    console.error("Error signing upload:", error);
    res.status(500).json({ error: "Failed to sign upload" });
  }
});

export default signRouter;

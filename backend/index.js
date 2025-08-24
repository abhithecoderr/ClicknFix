import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import ComplaintRouter from "./routes/complaint.js";
import signRouter from "./routes/signature.js";
import townRouter from "./routes/town.js";

dotenv.config();

const app = express();

const port = process.env.PORT || 3000;
const mongoURI = process.env.DB_URI;

app.use(express.json());
app.use(cors());

app.use(ComplaintRouter);
app.use(signRouter);
app.use(townRouter);

mongoose
  .connect(mongoURI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.get("/", (req, res) => {
  res.send("Environment variables loaded and application is running!");
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

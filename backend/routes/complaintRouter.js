import { Router } from "express";
import { getComplaints, postComplaints } from "../controllers/complaint.js";

const router = Router();

router.get('/', getComplaints);
router.post('/', postComplaints);

export default router;